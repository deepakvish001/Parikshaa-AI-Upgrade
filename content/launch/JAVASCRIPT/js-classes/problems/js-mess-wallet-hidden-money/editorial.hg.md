## Samasya

**Kaunsi wallet class paise wahan rakhti hai jahan bahar ka code chhoo nahi sakta?**

```text
Input             Output
2 5               ok
add 1 100         ok
scribble 1 9999   no
give 1 2 30       70 0
pay 2 50          70 30
show 1
```

100 jodne ke baad scribble normal properties banata hai jinhe class kabhi nahi padhti. Wallet 1 30 deta hai, to uske paas 70 aur wallet 2 ke paas 30 hai, jo 50 dene ke liye kam hai.

## Samasya samjho

- `scribble` kai milte julte property naam likhta hai, string `"#money"` bhi, jo private field nahi hai.
- `show` naye wallet ki dikhne wali properties bhi ginta hai, isliye public field bina scribble ke bhi pakda jaata hai.

> **Note:** scribble us ek object par nayi normal properties jodta hai, isliye ginti naye wallet par li jaati hai.

## Hal tak pahuncho

### Example 1: ek khaali wallet aur ek bhara

Do wallets lo. Pehle par `add(50)` `true` deta hai. Doosre ko 80 ka `give` `false` deta hai aur dono waise hi rehte hain. 50 ka `give` `true` deta hai: pehle mein 0 aur doosre mein 50.

**Kyun ye example?** mana kiya gaya transfer kahin paise nahi jodta.

### Brute force

Paise `_money` jaisi property mein rakho. Shareef code ke saath theek chalta hai, par class ke bahar ki koi bhi line use badal sakti hai, aur `Object.keys` use dikhata hai.

### Optimal

Class mein `#money = 0` declare karo. JavaScript `#money` naam sirf class body ke andar allow karta hai, isliye bahar ki koi line wahan nahi pahunchti, aur wo keys mein bhi nahi aata. Har method pehle amount check karta hai aur baad mein paise badalta hai. `give` `pay` ko dobara use karta hai aur doosre wallet ko tabhi deta hai jab payment safal ho; class ke andar `other.#money` allowed hai.

## Code likho

Ek `MessWallet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: underscore ko suraksha samajhna.

**`#` field language ke rule se private hai, achhi aadat se nahi.**
