## Samasya

**Kai training steps chalao jisme har layer ka rate uski jagah se aur trust uski apni lengths se aata hai.**

```text
Input                 Output
1                     4.000000000 9.000000000 3.200000000
2 1 0.4 0.5 0 0.9 2   0.400000000 0.600000000 0.400000000
2 1 2
3 4
-3 -4
1 2
0 0
0 1
```

Layer 0 ka rate base ka aadha hai aur trust bhi aadha, isliye wo push ka daswan hissa chalti hai. Layer 1 ke weights zero hain, uska trust 1 hai aur wo push ka 0.4 hissa chalti hai.

## Samasya samjho

- `fade` baad mein aane wali har layer ke liye ek baar lagta hai.
- Length poore array par li jaati hai, shape jo bhi ho.
- Push, lengths aur velocity sab step se pehle ke weights lete hain.

> **Note:** Jab `cap` trust ko nahi kaatta, tab kadam ki length par push ka asar nahi hota: wo rate guna weights ki length hai. Push sirf disha deta hai.

## Hal tak pahuncho

### Example 1: do weights ki ek layer

Weights [6, 8], push [0, 40], rate 0.1, cap 1. Lengths 10 aur 40 hain, trust 0.25. Kadam 0.1 · 0.25 · [0, 40] = [0, 1] hai. Seedha step [0, 4] hota. Kadam ki length 1 hai, weights ka daswan hissa.

**Kyun ye example?** Numbers dikhate hain ki kadam weights ka ek tay hissa hai.

### Brute force

Har step Python lists mein entry by entry karo. 40,000 weights aur 1000 steps par ye 40 million entries hain, aur har ek ko kai baar chhoona padta hai.

### Optimal

Layers ek doosre par nirbhar nahi, isliye ek ke baad ek poori karo. Rate ek baar nikalo. Har step mein push banao, saare axes ke sum se do lengths lo, trust chuno, aur velocity aur weights ke naye arrays banao. Kaam utna hi hai, par NumPy use poore arrays mein karta hai.

## Code likho

Input padho, `tune_layers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · weights) hai aur extra space O(weights) hai.

Aam galti: Zero wala rule chhod dena. Nayi aakhri layer aksar 0 se shuru hoti hai, uska trust 0 ho jaata, aur jis layer ko sabse zyada seekhna hai wahi kabhi nahi hilti.

**Jagah se rate, lengths se trust, aur zero ke liye ek rule.**
