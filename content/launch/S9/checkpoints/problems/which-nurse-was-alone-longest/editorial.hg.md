## Samasya

**Har nurse ke wo minutes gino jab duty par sirf wahi ho, aur sabse bada total batao.**

```text
Input   Output
4       3 6
0 10
5 8
12 20
7 14
```

Nurse 3, 14 se 20 tak akeli kaam karti hai, yaani 6 minute, jo nurse 1 ke 5 aur nurse 4 ke 2 se zyada hai.

## Samasya samjho

- Shift me start minute shamil hai, end minute nahi.
- Ek nurse ka akela time kai tukdon me aa sakta hai.
- Times ek billion tak hain, to minutes ek ek karke nahi likh sakte.

> **Note:** Do padosi start ya end times ke beech kuch nahi badalta, to sirf wahi gaps matter karte hain.

## Hal tak pahuncho

### Example 1: beech me aane wali nurse

Shifts (0, 6), (2, 4) aur (5, 9). Nurse 1, 0 se 2 aur 4 se 5 tak akeli hai, yaani 3 minute. Nurse 3, 6 se 9 tak akeli hai, wo bhi 3. Tie me nurse 1 jeetti hai.

**Kyun ye example?** Isme akela time do tukdon me hai aur ek tie bhi.

### Brute force

Har gap ke liye saari nurses dekho. 100000 nurses par ye bahut slow hai.

### Optimal

Har shift ke do events banao aur time se sort karo. Unpar chalo. Event handle karne se pehle, pichhle event se ab tak ka gap ek hi nurse ka hai agar count 1 hai. Tab duty wale numbers ka XOR uska number hota hai, kyunki number jodna aur hatana dono wahi XOR hai. Ek hi minute wale events 0 lambai ke gap banate hain, to unka kram matter nahi karta.

## Code likho

Input padho, `loneliest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-nurse-was-alone-longest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: start order me sirf padosi shifts dekhna, jisse lambi shifts chhoot jaati hain.

**Events sweep karo, aur akele active wale ka naam set ke bina XOR se nikaalo.**
