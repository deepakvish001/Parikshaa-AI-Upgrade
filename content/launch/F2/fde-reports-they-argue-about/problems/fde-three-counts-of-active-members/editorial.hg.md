## Samasya

**Har gym ke liye "active members" ki 3 purani ginti dikhao, aur saath me woh ek jis par sab raazi hue.**

## Samasya samjho

Meeting me koi jhooth nahi bol raha tha. Ek owner ne payments gine, ek ne visits, aur agency ne phones. Isliye hum sahi number nahi dhoondhte. Har matlab ko ek condition ki tarah likhte hain aur sabko unhi logon par ginte hain.

> **Note:** SQL likhne se pehle tay hua rule ek vaakya me likho aur sabse haan karwao. Phir query bas uska translation hai.

## Hal tak pahuncho

Teen baatein member ki apni row me hain. Visit `door_log` me hai, jahan ek insaan ki 40 rows ho sakti hain, ya ek bhi nahi.

**Kyun ye example?** Sample 2 me member 201 ne June me do baar swipe kiya. Agar kachcha log join karein, to woh member 2 rows ban jaata hai, aur `paid`, `came` aur `used_app` teeno zyada aate hain, jabki galti sirf darwaze wali ginti me thi.

Isliye pehle log ko June me aaye har insaan ki 1 row tak chhota karte hain. Tab LEFT JOIN kisi ko multiply nahi kar sakta, aur jo kabhi nahi aaye woh bhi table me rehte hain.

## Code likho

Har matlab ke liye ek `COUNT(CASE ...)` rakhne se 4 rules ek ke neeche ek saaf dikhte hain. NULL date se condition unknown ho jaati hai, isliye woh gini nahi jaati.

[[code-tabs]]

## Jaancho aur seekho

30 June ki shaam ka swipe, mana kiya hua swipe, day pass, aur aisa gym jahan sab 0 ho, yeh test karo. **Time complexity:** log par ek pass aur members par ek, lagbhag `O(S + M)` aur grouping.

Customer ke yahan purane numbers ko ek do mahine report me rehne do. Log apna number tab chhodte hain jab unhe dikhta hai ki farak kyun hai.
