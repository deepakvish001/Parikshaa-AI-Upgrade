## Samasya

**Har gym ke 3 sabse achhe sources dikhao aur baaki sab ek line me rakho, taaki lines ka jod gym ke total ke barabar ho.**

## Samasya samjho

Seedha "top 3" chupchaap rows phenk deta hai. Owner ne yahi pakda. Bache hue me do hisse hain: chhote sources, aur woh rows jahan naye member se kisi ne poochha hi nahi. Doosra hissa aksar sabse bada hota hai, aur agency use 2nd place par "others" likhkar chhupa na sake.

> **Note:** Limit wali har list ko ek control do: uski lines ka jod raw rows ki ginti ke barabar hona chahiye.

## Hal tak pahuncho

**Kyun ye example?** Sample 2 me Aundh ki 3 friend rows 3 tareeke se type hui hain. Saaf na karein to har ek 1 joining wala alag source hai. Tab others wali 2 rows place 1 jeet jaati, aur `friend` kamzor dikhta.

Steps:

1. Text saaf karo, phir gym aur source par group karo.
2. Asli sources ko `ROW_NUMBER` se rank karo, poore tie-break ke saath: ginti, fee, naam.
3. Jo sources kuch nahi batate unki place 4 karo, aur 3 se upar ki har place bhi.
4. Gym aur place par group karke jodo.

`RANK` yahan safe nahi hai: barabar ginti wale 2 sources ek hi place baant lete, aur aakhri grouping unhe ek line me mila deti.

## Code likho

Do arguments wala `MIN(4, ...)` SQLite me do me se chhota number deta hai, yeh aggregate nahi hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: theek 3 sources wala gym (aakhri line nahi aati), aisa gym jahan kisi se poochha hi nahi, aur ties. **Time complexity:** `N` rows ki grouping ke liye `O(N log N)`; ranking sirf thode se groups par chalti hai.
