Meenal ki mithai ki dukaan mein ek chhota network laddoo ke dibbe jaanchta hai. Har dibbe se `d_in` naap milte hain, aur `d_out` neurons ki ek layer un sab ko dekhti hai.

Input `X` ka shape `(n, d_in)` hai, har dibbe ki ek row. Rows ke aise group ko **batch** kehte hain. Weights `W` ka shape `(d_in, d_out)` hai: column `j` neuron `j` ka hai. Bias `b` ka shape `(d_out,)` hai, har neuron ka ek number. Layer ye nikaalti hai:

$$Z = X W + b, \qquad A = \max(0, Z)$$

Yahan $XW$ matrix product hai aur maximum har number par alag se liya jaata hai. Ye $\max(0, z)$ hi ReLU function hai: positive numbers ko waise hi rakhta hai aur negative ko 0 bana deta hai.

**`dense_relu(X, W, b)` likho** jo `(n, d_out)` shape ka `A` return kare.

Kabhi kabhi ek dibba akela aata hai, bina batch ke: tab `X` ka shape `(d_in,)` hai. Us case mein `(d_out,)` shape return karo. Jis batch mein ek hi dibba ho uska shape `(1, d_in)` hai aur usse `(1, d_out)` milna chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur jo tum return karo uska shape aur numbers print karta hai.
