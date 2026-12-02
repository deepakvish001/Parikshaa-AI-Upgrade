**Parikshaa Studio me abhi stress mode nahi hai. Ye planned hai.** Jab ye aayega, tum Studio ko 3 tukde doge: tumhara solution, ek brute force aur ek generator. Studio unhe browser me bahut saare chhote tests par chalayega, har ek seed se bana, aur pehla test dikhayega jahan 2 outputs alag hon, uske seed aur input ke saath, taaki tum use khol kar dobara chala sako.

Tab tak jo tareeka chalta hai wo is lesson ka local tareeka hai:

- **3 files aur shell loop:** `gen`, `brute` aur `fast`, ek baar compile kiye hue, aur `stress.sh` jo unhe tumhare apne computer par seeds 1, 2, 3, ... ke saath chalata hai. Ye judge ke kaam ke sabse kareeb hai, kyunki har program stdin padhta hai aur stdout likhta hai.
- **1 file ke andar loop:** C++ me loop `#ifdef LOCAL` ke neeche, `-DLOCAL` se compile kiya hua; Java me `brute` aur `fast` `Main` ke methods, `java Main stress` se shuru kiye hue.

1 file wale loop ko shell nahi chahiye, to ye us computer par bhi theek hai jahan script chalana mushkil ho. Is lesson ke runnable programs isi tarah ke hain: unka `main` loop chalata hai aur nateeja print karta hai, aur tum yahin un par Run daba sakte ho. Aisi file submit karne se pehle pakka karo ki judge wala hissa input padhta hai aur sirf jawab print karta hai.

> **Note:** Tum ise kisi bhi tareeke se chalao, contest ke baad generator, brute aur loop ko unke apne folder me rakh lo. S9 me tum inhe ek template banaoge jo 1 minute me taiyaar ho jaata hai.
