## Samasya

**Galat balances ki lambi list mein se woh thode din dhoondho jab galti hui thi.**

## Samasya samjho

Balance sab yaad rakhta hai. Agar bank ne 3 tareekh ko 10000 fee kaati aur kisi ne enter nahi ki, to book 3 ko galat hai, 4 ko, 5 ko, aur aage bhi. 19 rows, 1 wajah. Bookkeeper ko wajah chahiye.

> **Note:** Jab report mein bahut zyada rows hon, pehle poocho ki har row khabar hai ya kisi purani row ki goonj.

## Hal tak pahuncho

**Gap ab tak ki saari galtiyon ka balance hai, isliye nayi galti matlab gap ka badalna.** Hum har din ke gap ko pichhle gap se compare karte hain.

Maano Saturday ko -90300 ka gap hai, Sunday ko bank ki koi row nahi, aur Monday ko wahi gap. **Kyun ye example?** Naya kuch nahi hua. Par date se "kal" wala join Monday ko koi row nahi paata aur purana gap phir se report kar deta hai. "Pichhla din" ka matlab pichhli row hona chahiye, aur `LAG` wahi deta hai.

Sunday ko likhi entries bhi khoni nahi chahiye. `entry_dt <= day` unhe Monday ko apne aap utha leta hai, bina kisi special case ke.

## Code likho

Agency ki CTE sahi hai aur rehti hai. Hum gap aur default 0 wala `LAG` jodte hain. Doosra tab entries aur bank days ko ek time line par rakhta hai, jo lambi lists ke liye tez hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein gaps 0, -10000, -10000, -10000, 0 hain. Woh 2 dino par badalte hain.

**Time complexity:** subquery ke saath `P` bank days aur `C` entries ke liye `O(P · C)`; time line ke liye `O((P + C) log(P + C))`.

**Aam galtiyan:** bina default ka `LAG`, jo galat opening balance chhupa deta hai; date se kal nikalna; aur entries ko sirf usi din par join karna.
