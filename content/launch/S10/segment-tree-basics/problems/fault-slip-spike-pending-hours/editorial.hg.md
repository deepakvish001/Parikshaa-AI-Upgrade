## Samasya

**Diary ki ek range khaali dher par chalao, slots badalte rehte hain, aur bache hue ghante batao.**

```text
Input         Output
5 4           0
5 3 -1 4 -2   9
2 1 5         5
2 1 4
1 3 0
2 1 5
```

Slots 1 se 5 me dher me 5 aur 3 aate hain, crew 3 uthati hai, 4 aata hai, aur aakhri crew 4 aur 5 uthati hai. Kuch nahi bachta, to 0.

## Samasya samjho

- Positive slot utne ghante wali ek slip jodta hai.
- Negative slot upar se utni slips hataata hai, ya saari.
- Jawab ghanton ka jod hai, ginti nahi.

> **Note:** Ek block ki crew pehle wale block ki rakhi slips tak pahunch sakti hai.

## Hal tak pahuncho

### Example 1: slots ke do blocks

Left block 6, 2, 9 teen slips chhodta hai. Right block -2, 4 do purani slips uthata hai aur 4 ghante ki ek slip chhodta hai. Milkar slips 6 aur 4 bachti hain, yaani 10 ghante. Left block ki sirf sabse purani slip bachi.

**Kyun ye example?** Right block se bas uthane ki ginti chahiye, jabki left block ko apni sabse purani slips ke ghante dene padte hain.

### Brute force

Range ke slots ek list par chalao. Ek sawaal 30000 steps tak leta hai, aur 30000 sawaal milkar karib 9 · 10^8 ban jaate hain.

### Optimal

Block ke andar har uthana pehle usi block ki slip kaatta hai. Bachta hai: kuch uthane purani slips par, aur phir kuch slips jo rehti hain. Jodne ke liye `alive` = left ki slips minus right ke uthane lo. `alive` positive ho to left ki sabse purani `alive` slips rehti hain; warna extra uthane purani slips par chale jaate hain. Node ki sabse purani `k` slips ke ghante ke liye dekho ki left child ki kitni slips rehti hain: kaafi hain to left jao, warna unke saare ghante jodo aur right jao. Sawaal apne covering nodes ko right se left chalta hai aur baaki uthane saath le jaata hai.

## Code likho

Input padho, `pendingHours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fault-slip-spike-pending-hours-run]]

Time complexity O((n + q · log n) · log n) hai aur extra space O(n) hai.

Aam galti: left half ki sabse nayi slips rakhna. Right half ke uthane hamesha sabse nayi hataate hain.

**Pehle block ke andar kaato; padosi ke liye sirf bacha hua maayne rakhta hai.**
