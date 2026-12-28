Ek zile mein `d` rain gauges hain. Har toofan ke baad unmein se kuch chup rehte hain, aur har din alag set hota hai. Office ko har chup gauge ke liye ek number chahiye, aur ye bhi ki us par kitna bharosa karein.

Lambe records se gauges ka mean $\mu$ (`d` numbers) aur unki covariance matrix $\Sigma$ (`d` by `d`) pata hai, jahan $\Sigma_{ij}$ gauges $i$ aur $j$ ka covariance hai. Ek din ki baarish ko hum isi mean aur covariance wale Gaussian ka ek draw maante hain, yaani is density se:

$$p(x) = \frac{1}{\sqrt{(2\pi)^d \, |\Sigma|}} \exp\left(-\frac{1}{2} (x - \mu)^\top \Sigma^{-1} (x - \mu)\right)$$

Ab ek din dekho. Jin gauges ne report kiya wo **pata** hain. Har chup gauge $j$ ke liye office ko do numbers chahiye, us din ke **saare** pata gauges ke diye hone par:

- $x_j$ ka mean, jo khaali jagah bharta hai;
- $x_j$ ka variance, yaani uske baare mein jo ab bhi pakka nahi. Baaki chup gauges anjaan hi rehte hain: unhe kisi value par fix nahi kiya jaata.

**`fill_silent(X, mean, cov)` likho.** `X` 2-D float array hai, ek row ek din aur ek column ek gauge, aur jahan gauge chup hai wahan `nan`. `X` ke shape ke do arrays return karo:

- `filled`: pata values jaisi hain waisi, aur har `nan` ki jagah mean;
- `unsure`: har chup gauge ka variance, aur har pata gauge ke liye `0`.

Jis din kisi gauge ne report nahi kiya, us din kuch naya pata nahi chala: mean $\mu_j$ hai aur variance $\Sigma_{jj}$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
