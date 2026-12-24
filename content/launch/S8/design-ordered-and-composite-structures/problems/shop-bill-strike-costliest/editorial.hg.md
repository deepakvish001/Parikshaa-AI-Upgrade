## Samasya

**Aisa bill rakho jisse sabse nayi ya sabse mehengi line hatayi ja sake.**

```text
Input   Output
6       1
A 90    2
A 40    3
A 90    90
S       90
U       40
U
```

Do 90 me se pehla kat-ta hai. Baad wala 90 bill ke end me rehta hai, to agla undo wahi deta hai.

## Samasya samjho

- Lines ke judne ka ek kram hai.
- Barabar price wali do lines alag lines hain.
- `add` ka jawab sirf bachi hui lines ginta hai.

> **Note:** Pehli copy hatao ya aakhri, abhi number wahi aata hai, par top par alag line bachti hai, to aage ke jawab badalte hain.

## Hal tak pahuncho

### Example 1: do barabar prices

25, 80, 25, 80 jodo. Strike line 1 yani pehla 80 hataata hai. Undo line 3, doosra 80, hataata hai. Agla undo line 2 ka 25 hataata hai.

**Kyun ye example?** Isse dikhta hai ki kaunsi copy kati, isi se undo ka nazara tay hota hai.

### Brute force

List rakho aur strike par sabse badi price dhoondh kar pehli copy mitao. 40000 lines aur 20000 strikes par karodon steps.

### Optimal

Lines ko number do. Har number stack par aur (badi price, chhota number) wale heap me daalo. Hatana sirf line ko gone mark karta hai; top use karne se pehle gone walon ko pop karo.

## Code likho

Ek `BillPad` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-bill-strike-costliest-run]]

Time complexity O(log q) for each operation on average hai aur extra space O(q) hai.

Aam galti: undo me kati hui lines chhodna bhool jaana, ya barabar prices me nayi line pehle rakhna.

**Ek hi items ke do nazare ek saanjhe gone-mark se saath rehte hain.**
