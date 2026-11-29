Boxed number memory aur time dono khaata hai. Aam 64-bit JVM par (heap 32 GB se kam, to references 4 bytes ke) bytes yahan jaate hain:

| Storage | Har value | 10^7 values |
|---|---|---|
| `int[]` | 4 bytes, khud value | lagbhag 38 MB |
| `ArrayList<Integer>` | list me 4-byte reference + 16-byte `Integer` object (12-byte header, 4-byte value) | lagbhag 191 MB |

Yani 4 ke muqable lagbhag 20 bytes: **mote taur par 4 se 5 guna** memory. Theek number JVM par nirbhar hai. Cache me aane wali chhoti values objects baant-ti hain aur kam leti hain. Badha hua `ArrayList` kuch khaali slots bhi rakhta hai, jo aur zyaada leta hai.

**Time.** Har `add` ek object bana sakta hai, aur har `get` reference ke peechhe jaakar unbox karta hai. `int[]` apni values ek ke baad ek rakhta hai, to CPU unhe line se padhta hai. `Integer` objects heap me kahin bhi pade ho sakte hain, to CPU ko zyaada intezaar karna padta hai, aur garbage collector ko laakhon chhote objects sambhaalne padte hain. 10^7 values ke tight loop me boxed version aksar kai guna dheema hota hai.

**Contests me kya karein:**

- Bade tay size ke data aur hot loops ke liye `int[]` ya `long[]` lo.
- Sums aur counters `int` ya `long` me rakho, kabhi `Integer` me nahi. `Integer sum = 0; sum += x;` lagbhag har kadam par naya object box karta hai.
- `ArrayList<Integer>`, `HashMap<Integer, Integer>` aur `PriorityQueue<Integer>` theek-thaak sizes ke liye theek hain. Bas keemat jaano, aur jab n 10^6 ya usse zyaada ho aur time limit tight ho to `int[]` chuno.

**C++ me aisa kharch nahi.** Template asli `int` code banata hai, to `vector<int>` C++ array ki tarah saadi 4-byte values rakhta hai.
