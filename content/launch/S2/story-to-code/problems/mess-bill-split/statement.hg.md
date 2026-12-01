Bhopal ke ek hostel me kuch dost mess me saath khaana khaate hain, aur term ke ant me mess poore group ka `T` rupaye ka ek bill bhejta hai. Group me `n` dost hain, aur wo hamesha roll number ke kram me line lagate hain.

Wo bill aise baant'te hain:

- Har dost ek jaisa **base share** deta hai: `T / n` rupaye, neeche round karke.
- Jo rupaye bachte hain, yaani `T % n`, wo roll number ke kram me pehle doston ko **ek-ek** milte hain. To pehle `T % n` dost baaki se **1 rupaya zyada** dete hain.

**Kitne dost kitna dete hain?**

Jawab theek isi format me print karo. Maan lo `r = T % n`:

- Agar `r` 0 se bada hai, to do lines print karo: pehle `r friends pay X`, phir `m friends pay Y`, jahan `X = T / n + 1`, `Y = T / n` aur `m = n - r`.
- Agar `r` 0 hai, to bill poora barabar bat jaata hai. **Sirf ek line** print karo: `n friends pay Y`. Kabhi aisi line print mat karo jo `0 friends` se shuru ho.

Shabd hamesha `friends pay` hain, tab bhi jab ginti 1 ho.

Function `splitBill(T, n)` likho. Ye jawab ki lines strings ke array ki tarah lautata hai, aur uske aas-paas ka program unhe print karta hai. Bill `10^12` tak bada ho sakta hai, isliye use 64-bit type me padho.
