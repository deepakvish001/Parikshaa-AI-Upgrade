## Samasya

**Aisa lunch plan theek karo jisme har din wahi bachche aate hain.**

```text
Input     Output
1         5
1 3 5 2   1 2
          0 3
          4 3
```

Day 0 ko 1 2 milta hai. Wahi generator aage badh kar day 1 ko 0 3 aur day 2 ko 4 3 deta hai. 0 se 4 tak saare numbers aate hain, isliye `seen` 5 hai.

## Samasya samjho

- Ek din ke picks alag alag bachche hote hain, `replace=False` ki wajah se. Alag dinon mein wahi bachcha phir aa sakta hai.
- `seen` ek bachche ko ek hi baar ginta hai, chahe wo kitni bhi baar madad kare.
- Sample 2 mein do din kismat se barabar hain, isliye sirf barabar din bug ka saboot nahi hain. Har plan mein saare din barabar hon, tab hai.

> **Note:** Ye bug training wale programs mein aam hai. Har round mein rows phir se shuffle hoti hain, par har baar naye generator se, isliye order asal mein kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: kitaab kholna

Maan lo kisi seed ki stream ek helper wale teen dinon ke liye 3, 0, 2 deti hai. Kharab program har din kitaab page 1 par kholta hai aur 3, 3, 3 padhta hai. Sahi program kitaab khuli rakhta hai aur 3, phir 0, phir 2 padhta hai, isliye `seen` 3 hai, 1 nahi.

**Kyun ye example?** Day 0 dono tareekon mein sahi hai. Isi wajah se ek din wala test ye bug kabhi nahi pakadta.

### Brute force

Day 5 ke liye stream phir se shuru karo, day 0 se 4 ke picks phenk do, aur uske baad wale rakho. Ye sahi hai, par 2,000 dinon ke liye lagbhag 2 million calls lagti hain.

### Optimal

Generator banane wali line loop ke andar hai, isliye wo har din chalti hai aur pehle ke saare din bhool jaati hai. Use loop ke upar le jao. Ab ek hi generator hai, aur use din se din tak apni jagah yaad rehti hai. Aur kuch badalna nahi hai.

## Code likho

Input padho, `lunch_helpers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(days * n) hai aur extra space O(days * k) hai.

Aam galti: Har din ke liye `seed + day` use karna. Din alag dikhte hain, par ye tay ki hui stream nahi hai, aur seed 5 ka day 1 wala plan tab seed 6 ka day 0 wala plan hota hai.

**Generator ek baar banao, phir use saare dinon mein chalne do.**
