## Samasya

**Kaunsi class tokens deti hai, order mein bulati hai aur logon ko jaane deti hai, itni tez ki bahut saari requests sambhal le?**

```text
Input   Output
2 7     1
1       2
1       -1
1       OK
3 1     3
1       2
2       1
4
```

Sample 1 mein do takes ke baad machine full hai. Token 1 cancel hota hai, to ek jagah khaali hoti hai aur naya aadmi 3 paata hai. Phir call 2 return karti hai aur ek aadmi wait karta reh jaata hai.

## Samasya samjho

- Refuse hua take koi number kharch nahi karta.
- Cancel aur call hue tokens dono bas "waiting nahi" hain.

> **Note:** waiting logon ki ginti aur sabse bada diya number alag cheezein hain, isliye dono store karo.

## Hal tak pahuncho

### Example 1: beech se nikalna

Tokens 1, 2 aur 3 lo, phir token 2 chala jaata hai. States waiting, gone, waiting hain aur count 2. Ek call 1 leti hai. Agli call 2 se shuru hoti hai, dekhti hai ki wo gaya, 3 par jaati hai aur use return karti hai. Front mark kabhi peeche nahi jaata.

**Kyun ye example?** poore run mein har number ek hi baar paar hota hai.

### Brute force

Har call par number 1 se upar pehla waiting token dhoondho. Hazaron tokens ke baad har call saare purane tokens se guzarti hai, jo bahut dheema hai.

### Optimal

Token number se index hone wala states ka `vector` rakho, to naya token push se pehle ka size hai. Limit ke liye waiting count rakho. `callNext` front mark ko gaye hue tokens ke paar aage le jaata hai. Wo sirf aage jaata hai, to saari calls milkar tokens ki ginti jitna kaam karti hain. `cancel` number valid check karke bas state saaf karta hai.

## Code likho

Ek `TokenMachine` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: limit ko numbers ki range se check karna, jisme chale gaye log bhi gine jaate hain.

**Pehle state design karo; phir har method bas kuch lines ka hai.**
