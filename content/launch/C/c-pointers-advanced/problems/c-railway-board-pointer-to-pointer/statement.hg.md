Ek station par `n` platforms hain. Train ka naam memory mein **ek hi baar**, ek name card par likha hai. `char *platform[n]` batata hai ki har platform par kaunsa card khada hai.

Do aur tables cards ko nahi, platforms ko dekhti hain: `char **screen[n]` aur `char **index[n]`. Har entry mein **`platform` ke ek element ka address** hota hai. Shuru mein `screen[i]` aur `index[i]` dono mein `&platform[i]` hai.

**Chaar functions likho. Koi character badlo ya copy mat karo.**
- `void swap_trains(char **a, char **b)`: platforms `*a` aur `*b` apne cards badal lete hain.
- `void watch(char ***screen, char **platform)`: screen ab diya hua platform dikhati hai.
- `void swap_screens(char ***a, char ***b)`: do screens jo platforms dikhati hain unhe aapas mein badal leti hain.
- `void sort_index(char ***index, int n)`: **`index` ki entries** ka order aise badlo ki jin naamon tak wo pahunchti hain wo `strcmp` order mein hon. Barabar naam ho to chhota platform pehle. Koi platform nahi badalta.

Functions ke aas paas ka program likha hua hai. Entry dikhane ke liye wo platform number, wahan abhi wala naam aur card ka number print karta hai.
