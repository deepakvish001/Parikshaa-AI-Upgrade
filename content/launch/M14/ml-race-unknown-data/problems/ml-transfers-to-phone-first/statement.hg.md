Ek gaon ka bank har transfer ke `d` numbers dekhta hai: rakam, pichhle transfer ke baad ke din, balance ka badlaav waghairah. Baad mein use pata chalta hai ki kaunse transfer kharab the. Kharab wale kam hote hain: zyadatar files mein 100 mein se 3 se 10.

Tumhe `n` purane transfers unke nishaan ke saath milte hain (1 kharab, 0 theek) aur `m` naye bina nishaan ke. Bank tumhare numbers ke kram mein logon ko phone karega. **Har naye transfer ko ek score do: jitna zyada shak, utna bada.** Sirf kram maayne rakhta hai, size nahi.

Bank apne data ke baare mein itna bata sakta hai:

- Column ke zyadatar numbers chhote hain, aur kuch hazaaron guna bade. In mein se kuch bade numbers typing ki galti hain, aur wo theek rows mein bhi aate hain. Kuch columns zero se bahut neeche bhi jaate hain.
- Kuch columns mein kharab transfers zyadatar bade hote hain, kuch mein zyadatar chhote. Ek purana cashier kehta hai: "Ek do columns mein bahut chhota aur bahut bada, dono numbers dekhkar main dobara dekhta tha."
- Kuch columns kuch bhi nahi batate, aur kisi ko nahi pata kaunse.

Case ki jaanch is hisse se hoti hai: ek kharab aur ek theek naye transfer ke kitne pairs mein kharab wale ka score bada hai. $B$ kharab wale, $F$ theek wale aur $s_i$ tumhare scores hon to:

$$\text{AUC} = \frac{1}{|B| \cdot |F|}\sum_{i \in B}\sum_{j \in F}\left([s_i > s_j] + \frac{1}{2}[s_i = s_j]\right)$$

Yahan $[\ldots]$ shart sach hone par 1 hai, warna 0. File ka score uske cases ke AUC ka seedha mean hai, aur file tab accept hoti hai jab wo **kam se kam 0.88** ho.

**`suspicion(rows, bad, later)` likho.** `rows` ek `(n, d)` float array hai, `bad` 0 aur 1 ka 1-D array, `later` ek `(m, d)` float array. `later` ke kram mein `m` finite numbers return karo. Cases ka aapas mein koi rishta nahi. Koi bhi tareeka chalega.
