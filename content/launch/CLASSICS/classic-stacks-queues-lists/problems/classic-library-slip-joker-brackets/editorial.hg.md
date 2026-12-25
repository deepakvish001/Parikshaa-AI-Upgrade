## Samasya

**Batao ki dhabbon ko aise padha ja sakta hai ki brackets balance ho jaayein.**

```text
Input   Output
2       YES
(*))    NO
(*(
```

`(*))` ke dhabbe ko `(` padhne se `(())` milta hai; `(*(` ki koi reading aakhri bracket band nahi karti.

## Samasya samjho

- Dhabba `(`, `)` ya kuch nahi hai, har ek alag chuna jaata hai.
- Kram maayne rakhta hai: `)` ko pehle ek `(` chahiye.
- Saari slips ki lambai milkar 100000 tak hai.

> **Note:** Sirf brackets ginna kaafi nahi, kyunki `(` se pehle wala dhabba use band nahi kar sakta.

## Hal tak pahuncho

### Example 1: opener se pehle dhabbe

`**(` lo. Range 0 se 1, phir 0 se 2, phir 1 se 3. Aakhir me zero andar nahi, to jawab NO.

**Kyun ye example?** Zero ki seema ke bina sabse kam count negative dikhta aur ise galat maan leta.

### Brute force

Har dhabbe ke teeno readings try karo. 40 dhabbon par hi 10^18 se zyada strings ho jaati hain.

### Optimal

Kisi bhi prefix ke baad possible open counts ek range `lo..hi` banate hain. `(` dono badhata hai, `)` dono ghatata hai, `*` `lo` ghatata aur `hi` badhata hai. `hi` 0 se neeche gaya to har reading fail. Negative count allowed nahi, to `lo` ko 0 par le aao. Aakhir me `lo` 0 ho to YES.

## Code likho

Input padho, `canBalance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-slip-joker-bra-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `lo` ko negative rehne dena, jisse baad ke openers usme chhup jaate hain.

**Jab character ke paas choices hon, to states ki poori range lekar chalo.**
