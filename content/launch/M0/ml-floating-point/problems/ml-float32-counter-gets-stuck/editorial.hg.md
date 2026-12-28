## Samasya

**Float32 reading ko `k` chhote jod tak follow karo aur batao wo sach se kitni door rukti hai.**

```text
Input                Output
2                    2.000000000000 20000000.000000000000 5.000000000000
20000000.00 1.00 5   0.000061035156 1001.000000000000 0.000000000000
1000.00 0.25 4
```

20000000 par gap 2 hai. 1 jodne par paanchon baar wapas 20000000 aata hai, isliye 5 litre gayab hain.

## Samasya samjho

- Gap us start par nirbhar hai jo float32 mein rakha gaya.
- Har jod round hota hai, isliye jodne ka kram aur ginti dono matter karte hain.
- `missing` negative ho sakta hai: rounding upar bhi jaati hai.

> **Note:** Machine learning memory bachane ke liye float32, aur 16-bit float bhi, use karti hai. Das laakh chhote loss ka jod bilkul aise hi atak sakta hai.

## Hal tak pahuncho

### Example 1: 33554432 par meter

Wahan gap 4 hai. 3 jodo: asli jod 33554435 nishaan 33554436 se 1 door hai aur 33554432 se 3, isliye meter 4 kood jaata hai. Do glass 6 litre jodte hain, par meter 8 zyada dikhata hai: `missing` -2 hai.

**Kyun ye example?** Ye dikhata hai ki rounding se meter aage bhi bhaag sakta hai.

### Brute force

Float64 mein jodo aur har step ke baad result ko 32 bits mein daalo. Python tab 200000 tak steps haath se karta hai.

### Optimal

Start ko `np.float32` se rakho aur us number par gap `np.spacing` se poocho. Start aur step ki `k` copies ek float32 array mein rakho. `np.cumsum` baayein se daayein jodta hai aur har baar round karta hai, bilkul meter ki tarah. Aakhri value reading hai. Asli total se milane se pehle use float64 banao.

## Code likho

Input padho, `read_meter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: `k * step` ek saath jod dena. Ek bada step gayab nahi hota, isliye result lagbhag sahi dikhta hai aur problem chhup jaati hai.

**Float32 aisa scale hai jiske nishaan door hote jaate hain: bade number mein chhota jodte samay dhyaan do.**
