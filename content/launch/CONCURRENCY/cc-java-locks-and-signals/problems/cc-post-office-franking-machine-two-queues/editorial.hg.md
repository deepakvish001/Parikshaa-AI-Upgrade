## Samasya

**Ek machine do queues ko priority ke saath kaise seva de, bina kamzor queue ko hamesha rokay rakhe?**

```text
Input   Output
2 4     S 0 0
S       S 0 1
O       O 0 0
D       - 0 0
D
```

`k` 1 hai, to pehla `D` ordinary ke rukte hue speed post chunta hai, aur doosra ordinary.

## Samasya samjho

- `S`, `O` ya `-` batata hai machine kiske paas hai.
- Do numbers aapki do conditions par sote log hain.
- Speed post ka chunaav tabhi ginta hai jab koi ordinary ruka ho.

> **Note:** `leave` aur jaagne ke beech machine pehle hi li ja chuki hoti hai.

## Hal tak pahuncho

### Example 1: speed post ke peeche koi nahi

`k` 2 maano. Teen speed post log aur koi ordinary nahi: ye chunaav gine nahi jaate. Ordinary aata hai. Ab aur do speed post chunaav gine jaate hain, aur teesra chunaav ordinary ko milta hai.

**Kyun ye example?** limit sirf unko bachati hai jo sach mein ruke hain.

### Brute force

Ek condition aur `signalAll` har leave par sab sote logon ko jagata hai; ek ko chhod sab wapas so jaate hain, aur har ek ko rule khud nikalna padta hai.

### Optimal

Har kind ko apni condition aur count do. `enter` free machine turant leta hai, warna count badhakar `while` mein apne granted flag ka wait karta hai. `leave` kind chunta hai: speed, jab tak uska koi waiter na ho ya dono ruke hon aur ginti `k` tak pahunch gayi ho. Wo count ghatata hai, flag set karta hai aur sirf us condition par `signal` karta hai. Machine busy rehti hai, isliye chune hue thread ke chalne se pehle naya aadmi ghus nahi sakta. Koi ruka na ho to machine free hoti hai.

## Code likho

Ek `Franker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per request hai aur extra space O(1) hai.

Aam galti: machine ko free karke signal karna, jisse naya aane wala pehle le leta hai; ya har speed post chunaav ko ginna.

**Agla kaun, ye `leave` ke andar tay karo, aur usi kind ki queue ko signal do.**
