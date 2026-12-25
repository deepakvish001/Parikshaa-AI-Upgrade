## Samasya

**Kaunsa lock kai readers ko saath, writer ko akela, writers ko pehle aur order mein rakhta hai, aur haar maanne wale writer ko bhi sambhalta hai?**

```text
Input   Output
5       R1 waiting 0
R       R1 R2 waiting 0
R       R1 R2 waiting 1
W       R2 waiting 1
L 1     W3 waiting 0
L 2
```

Readers 1 aur 2 saath andar hain. Jab tak koi padh raha hai, writer 3 wait karta hai, isliye chart `L 2` ke baad hi milta hai.

## Samasya samjho

- Wait karta writer naye reader ka haq badal deta hai, chahe doosre readers andar hon.
- Interrupt hua writer koi nishaan na chhode.

> **Note:** jagna matlab andar aana nahi; har jaga hua thread apni condition `while` loop mein dobara dekhe.

## Hal tak pahuncho

### Example 1: writer ko bula liya

Reader 1 andar hai. Writer 2 call karta hai aur queue mein lagta hai. Readers 3 aur 4 ko queue khaali nahi milti, to wait karte hain. Ab writer 2 interrupt hota hai. Uska `finally` ticket hatata hai aur sabko jagata hai. Readers 3 aur 4 dobara dekhte hain: koi likh nahi raha, queue khaali hai, to reader 1 ke saath aa jaate hain.

**Kyun ye example?** jagaye bina wo reader 1 ke jaane tak, ya hamesha, rukte.

### Brute force

Sabke liye ek saada lock safe aur chhota hai, par tab do nurses kabhi saath nahi padh sakti, to doosre reader se hi andar wali list galat ho jaati hai.

### Optimal

Teen cheezein rakho: andar readers ki ginti, andar writer ka flag, aur wait karte writers ke tickets ki queue. Reader tab tak wait kare jab tak flag set ho ya queue mein ticket ho. Writer ticket jodta hai aur tab tak wait karta hai jab tak uska ticket sabse aage na ho aur andar koi na ho. `finally` mein wo ticket hatata hai aur `notifyAll()` call karta hai, success ke baad bhi aur interrupt ke baad bhi. `endWrite` aur aakhri `endRead` bhi sabko jagate hain.

## Code likho

Ek `ChartLock` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * p) hai aur extra space O(p) hai.

Aam galti: `startRead` mein sirf flag dekhna, ya library ka read-write lock fair mode mein lagana, jo aane ke order se chalta hai aur pehle aaye reader ko baad wale writer se aage jaane deta hai.

**Kaun wait kar raha hai, ye bhi state hai, aur wait chhodna use badalta hai.**
