Hash table **buckets** ka ek array rakhta hai aur har key ke liye 3 kadam karta hai:

1. **Hash:** hash function key ko ek number me badalta hai. Ek hi key ko hamesha wahi number dena chahiye.
2. **Bucket:** `bucket = hash % buckets` 1 bucket chunta hai.
3. **Sirf us bucket me dekho:** insert, find aur erase baaki ko kabhi scan nahi karte.

Agar keys barabar failti hain, to har bucket me lagbhag size ÷ buckets keys hoti hain, ek chhota constant. Average O(1) yahin se aata hai.

2 alag keys 1 bucket me gir sakti hain: 8 buckets aur number khud hash ho, to 13 aur 21 dono bucket 5 me jaate hain. Ye **collision** hai. Collisions se bacha nahi ja sakta, kyunki keys buckets se kahin zyada hain; achha hash bas unhe kam aur faila hua rakhta hai.

String ka hash har letter padhta hai, isliye L lambai ke word ka hash O(L) ka hai, O(1) ka nahi. Library ye tumhare liye karti hai: C++ me `std::hash`, Java me `hashCode()`.

**Hal kiya udaharan 1: ek kamzor hash aur ek behtar.** 8 words 8 buckets me jaate hain. Kamzor hash letters ki values jodta hai (a = 1, b = 2, ...). Anagrams listen, silent, enlist aur tinsel sabka jod 79 hai, to saare 4 bucket 7 me dher ho jaate hain. Polynomial hash `h = h · 131 + letter` karta hai, to letters ka kram maayne rakhta hai, aur wahi 8 words 8 me se 6 buckets use karte hain.

> **Note:** Achha hash bhi kuch buckets khaali chhodta hai aur kuch me 2 keys daalta hai. Asli baat ye hai ki koi bucket lamba na ho.
