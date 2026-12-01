Chalo n = 40 ke saath ek doubling loop ko kadam-kadam dekhte hain. Har frame loop body ke baad `i` aur `steps` dikhata hai, aur ab tak chhapi lines.

Loop i = 1 se shuru hota hai aur double hota hai: 1, 2, 4, 8, 16, 32. Agli value 64 hoti, jo 40 se zyada hai, to loop **6** kadam ke baad rukta hai. Formula se jaancho: ⌊log₂ 40⌋ = 5 (kyunki 2^5 = 32 ≤ 40 < 64 = 2^6), aur 5 + 1 = 6.

Dekho `steps` kitna dheere badhta hai jab `i` tezi se aage bhaagta hai. Agar n 40000 hota, to loop sirf 16 baar chalta.
