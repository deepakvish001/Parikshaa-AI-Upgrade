## Samasya

**Aise tape ko settle karo jisme pages usi jagah badal sakte hain, aur us pehle push par ruko jo badle hue numbers padhta.**

```text
Input         Output
2             stale 2 1
2 5           2.000000 0.000000
leaf 2 3      2.000000 3.000000
leaf 1 -1
mul 0 1
nudge 1 0.5
add 2 0
2 5
leaf 2 3
leaf 1 -1
mul 0 1
nudge 2 0.5
add 2 0
```

Case 1 mein `mul` ne sheet 1 ko stamp 0 ke saath likha tha, aur push se pehle stamp 1 hai. Case 2 mein badli hui sheet 2 ko kisi ne nahi likha.

## Samasya samjho

- Nudge koi sheet nahi hai, isliye use number nahi milta.
- Operation se pehle ka badlaav theek hai: operation naya stamp likhta hai.
- Jin sheets se aakhri sheet nahi bani, unka na push hota hai na jaanch.

> **Note:** Rukna ek tohfa hai. Stamps ke bina program aise slopes print karta hai jo normal dikhte hain, aur model bas kharab seekhta hai.

## Hal tak pahuncho

### Example 1: pottery class mein glaze ka daam

Sheet 0 hai 4, sheet 1 hai 5. Sheet 2 `mul 0 1` = 20 hai aur stamps 0 aur 0 likhti hai. Ab sheet 0 ko 1 se nudge kiya, stamp 1. Sheet 3 `mul 2 0` = 100 hai aur sheet 2 ke liye 0, sheet 0 ke liye 1 likhti hai. Wapas aate waqt sheet 3 ko dono stamps sahi milte hain: sheet 2 ko 5, sheet 0 ko 20 milta hai. Sheet 2 ne 0 likha tha aur stamp 1 hai: jawab `stale 2 0`.

**Kyun ye example?** Wahi badla hua page ek operation ke liye theek hai aur doosre ke liye stale, isliye har page par ek nishaan kaafi nahi.

### Brute force

Yaad rakho ki har nudge kis line par aaya aur har push se pehle us list mein dhoondho. Ye chalta hai, par khoj nudges ki ginti ke saath badhti hai, aur Python mein cell by cell chalna 10 million cells par kai seconds leta hai.

### Optimal

Har sheet ka ek counter rakho. Operation chale to theek unhi pages ke liye sheet aur counter ki jodi rakho jinhe uska push padhega. Aakhri sheet se wapas chalo, jinka slope nahi hai unhe chhodo, jodiyan milao, phir poore arrays se push karo. Ek jaanch mein ek hi step lagta hai, page kitna bhi bada ho.

## Code likho

Input padho, `settle_or_stop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) hai aur extra space O(n * m) hai.

Aam galti: `tanh` ko apna input likhne dena. Uska slope result se nikalta hai, isliye input badal sakta hai aur result nahi.

**Jo dobara padhna hai use likh lo, aur padhne se pehle stamp dekho.**
