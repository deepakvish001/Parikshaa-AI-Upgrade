Kisaano ki ek advice line ko 60 asli calls ka test set chahiye. Pehla set bas July ki pehli 60 calls thi: 52 pest ki, sab unhi teen dino ki, aur seed ki ek bhi nahi. October mein helper ne seed par galat jawab diya, aur kisi ko pehle se andaaza nahi tha.

**`choose(calls, places, least)` likho.** Har call ek dict hai jismein `id`, `at` (uska time, jaise `"2026-07-01T09:10"`) aur `kind` hain. `places` naye set ka size hai. Pehle tay karo ki har kind ko kitni jagah milegi:

1. Jo bhi kind aata hai use `least` jagah milti hain, ya jitni uski calls hain agar wo kam hon.
2. Bachi hui jagah **ek ek karke** di jaati hain. Agli jagah us kind ko jaati hai jiski value `calls / (places + 1)` sabse badi hai, yaani uski calls ki ginti ko uski abhi ki jagah se ek zyada se divide karke. Kinds barabar hon to alphabetical order mein pehla naam leta hai. Jis kind ke paas har call ke liye jagah ho gayi use aur nahi milti. Jab jagah khatam ho ya har call chun li gayi ho, ruk jao.

Phir calls ko **time par phaila kar** chuno. Ek kind ki calls ko `at` se sort karo, barabar time ho to `id` se. Jab kind ki `c` calls aur `p` jagah hon, to `(2 * i + 1) * c // (2 * p)` positions wali calls lo, `i` `0` se `p - 1` tak, ginti `0` se. Ye `p` barabar hisson ke beech hain.

Har kind se uski chuni hui ids ki list ka dict lautao, list time ke kram mein. Jis kind ko jagah nahi mili uski list khaali hai.
