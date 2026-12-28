## Samasya

**Ek photo ko ek photo wale dher ka roop do, bana hua function chalao, aur phir wapas asli roop mein lao.**

```text
Input      Output
2          2 3
2 3        2 0 5 30 1 0
12 10 15   1 3
40 11 10   2 4 0
1 3
7 9 5
```

Pehli photo ka sabse chhota number 10 hai, isliye 12 ban jaata hai 2 aur 40 ban jaata hai 30. Doosri photo `(1, 1, 3, 1)` ban kar andar jaati hai aur use `(1, 3)` ban kar bahar aana hai.

## Samasya samjho

- `(h, w)` mein 2 axes hain; machine ko 4 chahiye.
- Size 1 ka axis shape badalta hai, numbers nahi.
- Jab `h` ya `w` 1 ho, to wo 1 photo ka apna hai.

> **Note:** Lagbhag har trained model batch par kaam karta hai, isliye har akeli prediction se pehle ye chhota kadam aata hai.

## Hal tak pahuncho

### Example 1: kaagaz ki patli patti

Photo `[[6, 4]]` ka shape `(1, 2)` hai. Do naye axes ke saath wo `(1, 1, 2, 1)` hai. Machine 4 ghatati hai aur 2 aur 0 deti hai. Jagah 0 aur jagah 3 hatane par `(1, 2)` bachta hai aur table `[[2, 0]]`.

**Kyun ye example?** Yahan chaar mein se teen sizes 1 hain, isliye dikhta hai ki sirf size dekh kar pata nahi chalta ki kaunse axes jode gaye the.

### Brute force

Machine ko chhod kar uska kaam saadi lists par loops se karo. Steps utne hi hain, par asli model ke andar ka kaam tum dobara nahi likh sakte.

### Optimal

Dher ke liye jagah 0 par naya axis lagao aur colour ke liye jagah 3 par. Machine ek baar chalao. Phir jagah 0 aur jagah 3 ko naam lekar hatao. Numbers kabhi hilte nahi, isliye iska alag se koi kharch nahi.

## Code likho

Input padho, `clean_one` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h · w) hai aur extra space O(h · w) hai.

Aam galti: Squeeze ko bina axes bataye chalana. Zyadatar photos par chal jaata hai aur ek row ya ek column wali pehli photo par toot jaata hai.

**Sirf wahi hatao jo tumne lagaya tha.**
