## Samasya

**Parchiyon ke text ko, jisme har line par ek key aur value hai, har parchi ke ek dict mein badlo.**

```text
Input
1
{"text": "MILK TEST\nSample: 12\nFat: 4.1\n\nMILK TEST\nSample: 13\nFat: 3.8\n\n"}

Output
[{"Fat": "4.1", "Sample": "12"}, {"Fat": "3.8", "Sample": "13"}]
```

File mein do blocks hain aur beech mein ek khaali line. Har ek mein bina colon ki heading aur do keys hain, isliye `Sample` aur `Fat` wale do dict bante hain.

## Samasya samjho

- Khaali line parchi khatam karti hai; kai khaali lines bhi use ek hi baar khatam karti hain.
- File ka ant bhi parchi khatam karta hai.
- Bina colon wali line mein koi data nahi hota.

> **Note:** Aise exports chhoti machines aur purane programs se aate hain. Inka koi format document nahi hota, isliye reader likhne se pehle poore din ki ek asli file maango.

## Hal tak pahuncho

### Example 1: ek shaam ki parchiyan jisme ek test dobara hua

Lines hain `Sample: 9`, `Fat: 3.0`, `Fat: 3.4`, ek khaali line aur `Sample: 10`. Khule dict mein 9 aata hai, phir 3.0, phir uski jagah 3.4. Khaali line use save karti hai. 10 wala dict ant mein bhi khula hai, isliye wahan save hota hai.

**Kyun ye example?** Isme parchi khatam hone ke dono tareeke dikhte hain, aur do baar aane wali key bhi.

### Brute force

Pehle lines ko blocks mein kaato, phir pattern se har block ka dict banao, aur khaali wale hata do. Ye bhi sahi hai, par har line do baar rakhni padti hai.

### Optimal

Ek khule dict ke saath lines par ek baar chalo. Line ke kinaare saaf karo. Khaali ho to dict mein kuch hone par use save karo aur naya shuru karo. Colon ho to sirf pehle colon par kaato aur jodi rakh do. Loop ke baad dict khaali na ho to ek baar aur save karo.

## Code likho

Input padho, `read_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per file hai aur extra space O(n) hai.

Aam galti: Loop ke baad wala save bhool jaana. Jo file khaali line par khatam hoti hai usme sab theek chalta hai, isliye test file paas ho jaati hai aur asli file ka aakhri can gayab ho jaata hai.

**Record apne separator par khatam hota hai ya file ke ant par, jo pehle aaye.**
