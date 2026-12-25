Ek festival team apni light settings NumPy arrays mein rakhti hai. Do arrays jodne se pehle wo jaanna chahti hai ki NumPy dono shapes ko maanega ya nahi, aur kaunsi shape niklegi. Kuch shapes itni badi hain ki array ban hi nahi sakta.

**Function `result_shape(a, b)` likho.** `a` aur `b` Python integers ke tuples hain (shape khaali tuple `()` bhi ho sakti hai, jo ek akele number ki shape hai). `a` shape wale array `x` aur `b` shape wale array `y` ke `x + y` ki shape integers ke tuple mein lautao. Agar NumPy inhe jod nahi sakta to `None` lautao.

Rule: dono shapes ko **right se** milao. Left par jo jagah nahi hai use `1` maano. Har jagah dono sizes barabar honi chahiye, ya unme se ek `1` ho; tab result **doosri** size leta hai. Size `0` bhi ho sakti hai.

Is problem mein `np.broadcast_shapes` aur `np.broadcast` band hain.
