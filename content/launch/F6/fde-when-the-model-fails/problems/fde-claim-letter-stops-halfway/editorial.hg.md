## Samasya

**Aise tukdon se ek letter jodo jo thoda dohraate hain, tokens ki ek tay ginti ke andar.**

```text
Input
2
{"per_call": 50, "room": 200, "pieces": [["I lost one silver tea str", "length"], ["lver tea strainer and a coat. Thank", "length"], [" you.", "end"]]}
{"per_call": 50, "room": 200, "pieces": [["Dear Sir. I lost a sitar", "length"], ["st a sitar", "length"]]}

Output
{"calls": [[0, 50], [25, 50], [48, 50]], "text": "I lost one silver tea strainer and a coat. Thank you.", "whole": true}
{"calls": [[0, 50], [24, 50]], "text": "Dear Sir.", "whole": false}
```

Case 1 teen tukdon ko ek saaf letter mein jodta hai. Case 2 gol gol ghoomta hai, isliye rukta hai aur sirf poora sentence wapas deta hai.

## Samasya samjho

- `"length"` error nahi hai. Wo kehta hai: abhi aur hai.
- Ek call ki limit `per_call` aur bache hue mein se chhoti wali hai.
- Adhoora letter adhoora hi kaha jaata hai, taaki app insaan ko bula sake.

> **Note:** Agar bahut letters ko teen ya zyada calls lagti hain, to sirf limit mat badhao. Cheezon ki list records mein maango aur letter apne code se likho.

## Hal tak pahuncho

### Example 1: ek school bag ki chhoti list

Letter hai "a red box, a blue box", aur agla tukda hai "a blue box, a cap". Text "a blue box" mein 10 characters hain aur wo dono taraf hai, isliye sirf ", a cap" judta hai. Agar tukda "x, a cap" se shuru hota, to akela "x" rehta aur hum "boxx" padhte.

**Kyun ye example?** Ye rule ki keemat dikhata hai: 8 se kam characters ki asli repetition bhi reh jaati hai, kyunki letter kho dena use do baar dekhne se bura hai.

### Brute force

Letter ki har wo jagah try karo jahan se repetition shuru ho sakti hai. Isme bhi sabse lamba pehle milta hai.

### Optimal

Jab tak tokens hain loop chalao. Chhoti limit ke saath poochho, lage hue tokens ghatao, overlap sabse badi length se 8 tak dhoondho, aur baaki jodo. Phir pehle stop word dekho, aur uske baad hi ye ki kuch juda ya nahi. Loop ke bahar aakhri ant wale nishaan ke baad kaato.

## Code likho

Input padho, `write_letter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p · n²) per case hai aur extra space O(n) hai.

Aam galti: Tukdon ko `strip` se saaf karna. Kati hui jagah ka space letter ka hissa hai.

**Kata hua text aadhi kaamyabi hai: aage badho, par limit ke saath, aur kabhi mat chhupao ki ant gayab hai.**
