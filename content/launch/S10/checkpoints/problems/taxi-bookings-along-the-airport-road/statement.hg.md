Airport city se ek lambi seedhi road guzarti hai. Ek taxi driver phone par aaj ki `n` bookings dekhta hai. Booking `i` kehti hai: minute `s_i` par kilometre mark `p_i` par pahuncho, aur passenger minute `e_i` par kilometre mark `q_i` par utrega, aur `f_i` rupaye dega.

Khaali taxi me driver ko har kilometre ke liye 1 minute lagta hai, kisi bhi taraf, aur wo kahin bhi wait kar sakta hai. Isliye booking `i` ke baad booking `j` tabhi ho sakti hai jab `s_j - e_i ≥ |p_j - q_i|`. Din ki pehli booking koi bhi ho sakti hai, kyunki driver jahan chahe wahan se shuru karta hai. Booking ya to poori hoti hai ya bilkul nahi.

**Driver zyada se zyada kitna total fare kama sakta hai, batao.**

Function `bestEarnings(rides)` likho (Python aur C me: `best_earnings`), jahan har ride `s, p, e, q, f` hai.
