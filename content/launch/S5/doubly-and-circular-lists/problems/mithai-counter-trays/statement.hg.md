Gupta ji ki mithai shop me ek glass counter hai jisme `c` trays ki jagah hai. Har tray ka ek number `key` aur ek price tag `value` hai. Kuch trays **regular** hain (class `1`: barfi, peda) aur kuch **festival** trays hain (class `2`: kaju katli, special laddoo boxes). Jo trays counter par nahi hain wo peeche ke kamre me intezaar karti hain.

Din bhar do cheezein hoti hain:

- `get key`: ek customer tray `key` maangta hai. Agar wo counter par hai to uski value batao; nahi to `-1` batao. Tray maangna use **use** karna ginta hai.
- `put key value cls`: tray `key` value `value` aur class `cls` ke saath counter par aati hai. Agar wo pehle se counter par hai, to uski value aur class badal jaati hain, aur ye use karna ginta hai. Agar wo nayi hai aur counter **bhara** hai, to pehle ek tray peeche ke kamre me jaati hai: **sabse pehle use hui regular tray**; sirf agar counter par koi regular tray nahi hai, to sabse pehle use hui festival tray.

**Har `get` ka jawab print karo.**

Do functions likho, `getTray(key)` aur `putTray(key, value, cls)` (Python aur C me: `get_tray`, `put_tray`). Har ek O(1) me chalna chahiye. Key se node ka ek map aur **do doubly linked lists** use karo, har class ki ek, jisme sabse haal me use hui tray aage ho.

> **Note:** Regular tray pehle hatti hai chahe festival tray bahut pehle use hui ho. Tray update karna use doosri class me le ja sakta hai.
