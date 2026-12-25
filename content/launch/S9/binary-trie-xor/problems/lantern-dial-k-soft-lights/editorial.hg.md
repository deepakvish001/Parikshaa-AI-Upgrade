## Samasya

**Aisa dial number x chuno ki a_i XOR x me k-th sabse chhota jitna ho sake utna chhota ho.**

```text
Input           Output
5 3             2 12
12 7 14 10 13
```

x = 12 par teen sabse chhoti values 0, 1 aur 2 hain, to teen laalten ke liye limit 2 kaafi hai.

## Samasya samjho

- Ek hi number x sab codes par lagta hai.
- Limit L nayi values me k-th sabse chhoti hai.
- Barabar L wale dials me sabse chhota print hota hai.

> **Note:** Best dial zaroori nahi ki codes me se ho, aur bada group hamesha sahi nahi hota.

## Hal tak pahuncho

### Example 1: do groups, dono se lena padta hai

Codes 1, 2, 9 aur k = 3 lo, yaani teeno chahiye. Bit 3 par kisi taraf 3 nahi, to limit kam se kam 8 hai. Dial bit 0 ho to block 1, 2 pehle aata hai aur code 9 abhi chahiye; dial uske neeche bits 001 copy karta hai, to baaki ka kharcha 0 hai aur limit 8, x = 1. Dial bit 1 ho to code 9 pehle aata hai aur 1, 2 dono chahiye; dono ek saath 0 nahi ban sakte, to ye raasta kharab hai. Jawab 8 aur 1.

**Kyun ye example?** Jab kisi taraf k nahi, to pehli taraf poori li jaati hai, aur baaki sirf doosri taraf tay karti hai.

### Brute force

Har x try karo, values sort karo aur k-th padho. 30-bit codes me ye ek billion dials hain.

### Optimal

Codes sort karo, to barabar upar ke bits wale codes ek block banate hain. Bit b par block 0 wale aur 1 wale codes me batta hai. Dial ka bit tay karta hai ki kis hisse ko 0 milega aur wo pehle aayega. Us hisse me kam se kam k codes hon to limit me yahan 0 hai aur hum andar chalte hain. Kisi me k na ho to limit me 1 aayega hi; pehla hissa poora liya jaata hai aur k ghata kar doosre me chalte hain. Har block se zyada se zyada ek baar hi har tarah se poochha jaata hai, to kaam 30n ke aas-paas rehta hai.

## Code likho

Input padho, `softDial` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lantern-dial-k-soft-lights-run]]

Time complexity O(30 · n) hai aur extra space O(n) hai.

Aam galti: hamesha bade hisse me ghus jaana.

**Dial ka bit sirf tay karta hai ki kaunsa aadha pehle aaye; jawab jis aadhe par tika hai, usme recursion karo.**
