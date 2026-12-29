## Samasya

**Wo test sawaal dhoondho jinke jawab par ab bharosa nahi, aur calls ke wo kinds jinhe bache hue sawaal mushkil se chhoote hain.**

```text
Input
1
{"today": "2026-09-10", "golden": [{"id": "G1", "kind": "pest", "checked": "2026-04-12", "notes": ["N1"]}, {"id": "G2", "kind": "pest", "checked": "2026-04-12", "notes": ["N2", "N3"]}, {"id": "G3", "kind": "water", "checked": "2026-04-20", "notes": ["N3"]}, {"id": "G4", "kind": "pest", "checked": "2026-04-20", "notes": ["N4"]}], "notes": [{"note": "N2", "on": "2026-06-01", "what": "changed"}, {"note": "N1", "on": "2026-07-15", "what": "withdrawn"}], "calls": {"pest": 30, "water": 30, "disease": 40}}

Output
{"recheck": ["G2"], "retire": ["G1"], "thin": ["disease"]}
```

N1 withdrawn hua, isliye G1 jaata hai. N2 April ke check ke baad June mein badla, isliye G2 phir dekha jaayega. Do achhe sawaal pest aur water ke hain, aur 40 percent calls wale disease ka ek bhi nahi.

## Samasya samjho

- `checked` sawaal ka hai aur `on` note ka; time mein unka kram faisla karta hai.
- Ghoshna wali entry par abhi kuch nahi karna, par wo calendar ki ek date hai.
- `thin` sirf achhe sawaalon ke baare mein hai, kyunki baaki tab tak baahar hain jab tak koi un par kaam na kare.

> **Note:** Ise har mahine chalao. Sawaal phir check ho jaaye to sirf uska din badalta hai, aur wo bina nayi id ke achha ho jaata hai.

## Hal tak pahuncho

### Example 1: aath achhe sawaalon mein ek weather wala set

Weather achhe sawaalon ka 12.5 percent hai. Baarish mein uski calls 40 percent hain, aadha 20, isliye wo thin hai. April mein uski calls 20 percent thi, aadha 10, aur wo theek tha.

**Kyun ye example?** Set bilkul nahi badla, sirf duniya badli.

### Brute force

Har sawaal ke liye note entries ki poori list phir padho. 1000 sawaal, har ek ke 4 notes aur 1000 entries par ye ek case ke liye chaalis laakh baar dekhna hai.

### Optimal

Entries par unke kram mein ek baar chalo aur baad wali entry ko pehle wali ki jagah lene do, today ke baad wali chhod kar. Wahi aakhri entry dono baatein batati hai: note withdrawn hai kya, aur check ke baad kuch hua kya. Achhe sawaal kind se gino aur hisson ko multiply karke milao, taaki kuch round na ho.

## Code likho

Input padho, `look_over` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g + e) per case hai aur extra space O(g + e) hai.

Aam galti: Purane pad chuke sawaalon ko bhi ginna. Tab water achhi tarah test hua dikhta hai, jabki uska ek bhi jawab ab sahi nahi.

**Test set bhi ek product hai: use bhi ek din chahiye jab wo aakhri baar jaancha gaya.**
