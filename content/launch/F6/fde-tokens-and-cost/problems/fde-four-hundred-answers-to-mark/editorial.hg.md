## Samasya

**Kai chhote jawab kam calls mein bhejo, taaki lambi instructions ka paisa kam baar lage.**

```text
Input
1
{"answers": [["Asha", 500], ["Bilal", 550], ["Chetan", 300], ["Divya", 1200]], "head": 900, "max_input": 2000, "each_out": 60, "max_output": 300}

Output
{"blank": [], "bundles": [["Asha", "Bilal"], ["Chetan"]], "saved": 900, "teacher": ["Divya"]}
```

Asha aur Bilal ek call mein hain, Chetan se agli shuru hoti hai, Divya ka jawab bahut lamba hai. Teen ki jagah do calls 900 tokens bachati hain.

## Samasya samjho

- Instructions har bundle mein ek baar gini jaati hain.
- Reply ki apni limit hai, aur wo jawabon ki ginti se badhti hai, unki lambai se nahi.
- Khaali aur bahut lambe jawab khule bundle ko waisa hi chhod dete hain.

> **Note:** Model se kaho ki marks ke saath har bachche ka ID dohraaye. Bundle mein reply ek jawab chhod sakti hai, aur tab jagah se gine marks galat bachche ko chale jaate hain.

## Hal tak pahuncho

### Example 1: chhote jawabon wala class test

Head 100, input limit 200, har reply 10 tokens, output limit 30. 20, 20, 20 aur 20 tokens ke jawab: pehle teen input ke 160 lete hain par output ke poore 30, isliye chautha naya bundle kholta hai. Bacha: 100 × (4 − 2) = 200.

**Kyun ye example?** Yahan bundle reply se band hota hai, jabki input mein do aur ki jagah thi.

### Brute force

Shuru ka sabse lamba hissa lo jo dono limits maane, use kaato, aur baaki par phir se shuru karo, har baar naya jod. Jawab sahi hai, par 1000 jawabon mein wahi numbers kai baar judte hain.

### Optimal

Jawabon par ek chakkar lagao aur khule bundle ke use hue tokens yaad rakho. Pehle khaali aur bahut lambe alag karo, phir dono limits dekho, aur naya bundle tabhi kholo jab ek limit toote. Bachat hai head guna wo calls jo nahi karni padi.

## Code likho

Input padho, `pack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Bundle ko sirf input se bharna. Sab theek lagta hai, jab tak bahut chhote jawabon wali raat na aaye, jab reply kat jaati hai aur aakhri bachchon ke marks nahi aate.

**Bundle ke do sire hain, jo andar jaata hai aur jo wapas aata hai, aur dono ki apni limit hai.**
