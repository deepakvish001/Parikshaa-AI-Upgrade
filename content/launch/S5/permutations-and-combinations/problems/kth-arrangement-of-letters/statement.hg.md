Pune ka boys' hostel har locker ko ek secret code deta hai. Warden Joseph sir **alag-alag** letters ka ek set chunte hain, aur codes un letters ki saari arrangements hain. Unke paas ek code book hai: har arrangement ek baar likhi hui, **dictionary order** me, aur 1 se numbered. Letters `a b c` ke liye book me hai `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

Books lambi hain. 20 letters ke saath `20! = 2432902008176640000` codes hain, to koi unhe likh nahi sakta. Students ek word aur ek number `k` lekar aate hain aur poochhte hain: "in letters ke liye code number `k` kya hai?"

**Har sawaal ke liye word ke letters ki `k`-vi arrangement print karo, dictionary order me, 1 se ginti karke.**

- Diye gaye word me letters ka kram maayne nahi rakhta: sirf letters ka set maayne rakhta hai.
- `k` hamesha 1 aur `n!` ke beech hai, jahan `n` letters ki ginti hai.

Ek recursive function `kthArrangement(pool, k, fact)` likho (Python aur C me: `kth_arrangement`) jahan `pool` me abhi tak unused letters hain, **sorted**, aur `fact[m] = m!`:

- base case khaali pool hai: khaali word lautao;
- warna, pool me `m` letters ke saath, har sambhav pehla letter `(m − 1)!` codes ka ek block shuru karta hai. Wo block dhoondho jisme code `k` hai, uska letter lo, aur baaki letters ke liye wahi sawaal hal karo.

`k` `20!` jitna bada ho sakta hai, to use 64-bit integer chahiye.
