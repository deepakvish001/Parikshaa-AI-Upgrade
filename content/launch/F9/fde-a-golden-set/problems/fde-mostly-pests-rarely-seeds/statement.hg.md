Asli calls se aisa test set chuno jismein har kind ki call ho, aur calls time par phaili hon.

Kisaano ki ek advice line ne July ki pehli 60 calls ko test set bana liya. Seed ki ek bhi nahi thi, aur baad mein helper ne seed par galat jawab diya.

**`choose(calls, places, least)` likho.** Har call ek dict hai jismein `id`, `at` (uska time, jaise `"2026-07-01T09:10"`) aur `kind` hain. `places` naye set ka size hai.

**Pehle tay karo ki har kind ko kitni jagah milegi:**

1. Jo bhi kind aata hai use `least` jagah milti hain, ya jitni uski calls hain agar wo kam hon.
2. Bachi hui jagah **ek ek karke** di jaati hain, har ek us kind ko jiska `calls / (places + 1)` sabse bada hai: uski calls ki ginti ko uski abhi ki jagah se ek zyada se divide karke. Kinds barabar hon to alphabetical order mein pehla naam leta hai.
3. Jis kind ke paas har call ke liye jagah ho gayi use aur nahi milti. Jab jagah khatam ho ya har call chun li gayi ho, ruk jao.

**Phir har kind ki calls chuno.** Unhe `at` se sort karo, barabar time ho to `id` se. Jab kind ki `c` calls aur `p` jagah hon, to `(2 * i + 1) * c // (2 * p)` positions wali calls lo, `i` `0` se `p - 1` tak, ginti `0` se.

Har kind se uski chuni hui ids ki list ka dict **return karo**, list time ke kram mein. Jis kind ko jagah nahi mili uski list khaali hai.
