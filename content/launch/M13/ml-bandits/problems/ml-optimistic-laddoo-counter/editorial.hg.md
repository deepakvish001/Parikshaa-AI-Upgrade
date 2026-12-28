## Samasya

**Ummeed wale score se rounds khelo, aur visits batao aur ye bhi ki sabse achhe counter par tike rehne ke mukable kitna gaya.**

```text
Input           Output
1               1 2 1 1 1 2 1
2 7 2.00        6
4 4 2 3 2 3 2
2 1 8 3 4 0 6
```

Counter 1 kuch der aage rehta hai, par round 6 tak counter 2 ki iklauti visit itni purani ho jaati hai ki bonus use 4.677 tak utha deta hai, jabki doosra 4.589 par hai.

## Samasya samjho

- Row ka column us counter par visit ka number hai, round ka nahi.
- Log mein `t` wo round hai jo ab khela jaayega, isliye pehli asli choice `ln(k + 1)` leti hai.
- Regret ka muqabla shuru se ant tak ek hi counter se hai.

> **Note:** `c = 0` ho to ek kharab pehla laddoo sabse achhe counter ko hamesha ke liye chhupa sakta hai.

## Hal tak pahuncho

### Example 1: do counters par teen rounds

Counter 1 par marks 6, 2 hain aur counter 2 par 5, 9, aur c = 1. Round 1 aur 2 mein 6 aur 5 milte hain. Round 3 mein dono ki ek visit hai, isliye dono bonus sqrt(ln 3) = 1.048 hain. Scores 7.048 aur 6.048 hain. Wo phir counter 1 leta hai aur 2 paata hai.

**Kyun ye example?** Ginti barabar ho to bonus kat jaata hai aur sirf average faisla karta hai.

### Brute force

Har round se pehle average ke liye visits ki poori list dobara padho. 20,000 rounds par ye plain Python mein lagbhag 200 million steps hain.

### Optimal

Score ko sirf ek sum aur ek ginti chahiye. Dono arrays mein rakho. Ek line saare scores deti hai, sabse bade se `1e-9` ke andar pehli jagah choice hai, ginti batati hai kaunsa mark agla hai, aur phir us counter ka sum aur ginti badhte hain. Ant mein sabse bada row sum lo aur mile hue marks ghatao.

## Code likho

Input padho, `hopeful_visits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kT) hai aur extra space O(k + T) hai.

Aam galti: Log mein kul rounds daal dena. Bonus ko waqt ke saath dheere badhna chahiye, apne aakhri size se shuru nahi hona chahiye.

**Jo kam try hua hai uske liye ummeed rakho, aur har try se us ummeed ko ghatne do.**
