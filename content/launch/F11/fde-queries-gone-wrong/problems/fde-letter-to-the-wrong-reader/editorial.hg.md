## Samasya

**Har reader ki purani books gino, aur sirf unhe likho jinke paas aisi 3 ya zyada hain.**

## Samasya samjho

Rule ke 2 hisse hain. "30 din se zyada late" **ek book** ki baat hai. "3 ya zyada" **ek reader** ki baat hai. Purani query dono ko `HAVING` mein daalti hai, jahan sirf groups hote hain.

Wahan `COUNT(*)` un 3 books ko ginta hai jo Mrs. D'Souza ke ghar par hain. Aur `l.due_on` 3 books ke liye 1 hi value hai. SQLite use us row se leta hai jo `MIN(l.due_on)` ko mili, yaani unki sabse purani book. Isliye 1 purani book un 3 ke liye bol deti hai.

> **Note:** Kai databases `HAVING` mein seedhe column ko error dekar mana kar dete hain. SQLite nahi karta, aur MySQL ko bhi aisa set kiya ja sakta hai. Wahan query saalon chalti hai, aur galti koi reader pakadta hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein M-207 Mrs. D'Souza hain: 3 books bahar, unme 1 purani. M-315 ke paas 3 purani hain, aur uske baare mein purani query sahi hai. Isiliye kisi ne dhyaan nahi diya.

Book wali condition ko `WHERE` mein le jao. Ab nayi books ginti se **pehle** nikal jaati hain, aur `old_books` aur `oldest_due` dono sirf purani books ki baat karte hain.

Ek lubhaane wala aadha ilaaj hai `HAVING` mein `MAX(due_on)`: "sabse nayi book bhi purani hai". Mrs. D'Souza bach jaati hain, par 3 purani books wala reader 1 aur book lekar chhoot jaata hai.

## Code likho

Pehla tab pehle filter karta hai. Doosra har loan par 1 ya 0 lagata hai aur unhe jodta hai.

[[code-tabs]]

## Jaancho aur seekho

Theek 30 din, March mein chalayi gayi list, aur purani aur nayi dono books wala reader try karo.

**Time complexity:** `N` loans ke liye `O(N log N)`.

**Poocho ki pichhle mahine kitni chitthiyan gayi thi**: un readers ko bhi library se khabar milni chahiye.
