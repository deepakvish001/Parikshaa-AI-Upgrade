**Function `result_shape(a, b)` likho.** `a` aur `b` Python integers ke tuples hain (shape `()` bhi ho sakti hai, jo akele number ki shape hai). `a` shape wale array `x` aur `b` shape wale `y` ke `x + y` ki shape integers ke tuple me lautao, ya NumPy jod na sake to `None`. Kuch shapes itni badi hain ki array ban hi nahi sakta.

Rule: dono shapes ko **right se** milao. Left par jo jagah nahi hai use `1` maano. Har jagah dono sizes barabar hon, ya ek `1` ho; tab result **doosri** size leta hai. Size `0` bhi ho sakti hai.

Is problem me `np.broadcast_shapes` aur `np.broadcast` band hain.
