Chalte hue rental bill ko aise badlo ki wo purana aur naya, dono price rules sambhaale. **Editor me `bill(sessions, change)` ko badlo.**

Kolkata ka ek studio bands ko rehearsal rooms kiraaye par deta hai. Purana rule, jo code aaj maanta hai: *shuru hua har paav ghanta (15 minute) paid hai*, room ke hourly rate ke ek chauthai par, aur ek session ka total poore paisa tak round hota hai, half up. Ab owner kehte hain: *"April se shaam dedh guna mehngi hai, aur koi band ek din ke liye 1,500 rupaye se zyada nahi dega. Par jo pehle tay hua tha wo waisa hi rahega."*

**Input**

- `change` me `from` (ek date), `evening` (do times, `["18:00", "22:00"]`) aur `most` (paisa) hain.
- Session me `id`, `band`, `day`, us din ke `from` aur `to`, `rate` (ek ghante ka, paisa me), `booked` (ek date) aur kabhi `moved` (wo date jab band ne doosre time par haan ki; `day`, `from` aur `to` naya time dikhate hain) hote hain.

**Rules**

1. **Kaunsa rule?** Aakhri baar tay hone ki date faisla karti hai: `moved` agar hai, warna `booked`. `change["from"]` ko ya uske baad naya rule, usse pehle purana. Session ke `day` se farak nahi padta.
2. **Shaam.** Naye rule me quarters pehle jaise hi gine jaate hain, session ki shuruaat se. Jo quarter shaam ke pehle time par ya uske baad aur doosre time se pehle **shuru** hota hai, wo dedh guna mehnga hai. Round ek hi baar, poore session ke liye.
3. **Din ka sabse zyada.** Ek band aur ek `day` ke liye uske saare **naye rule wale** sessions milkar zyada se zyada `most` ke hain. Unhe `from`, phir `id` ke order me lo: har ek apna price deta hai jab tak kuch bacha hai, aakhri sirf baaki hissa, aur uske baad wale `0`. Purane rule wale sessions na is rakam ko use karte hain, na usse kat-te hain.

Har session ke `id` se uske paisa ka **dict return karo**.
