Training ab behtar nahi ho rahi, aur Farhan ko shak hai ki layer ke kuch hisse so rahe hain. Layer shape `(n, d)` ka batch `X` padhti hai, har example ki ek row. Uske weights `W` ka shape `(d, m)` hai aur bias `b` ka shape `(m,)`:

$$Z = X W + b, \quad H = \max(0, Z)$$

Ye maximum ReLU hai, har cell par alag. Jahan $Z > 0$ hai wahan slope 1 hai aur baaki har jagah 0, theek 0 par bhi. Baaki network shape `(n, m)` ka `G` wapas bhejta hai, yaani `H` ke har cell ke liye loss ka gradient.

Teen sawaal:

- **Kaun so raha hai?** Unit `j` **so raha** hai agar uska output `H[r][j]` har row `r` par 0 hai.
- **Kaunse weights ko kuch nahi milta?** Row `r` weight `W[i][j]` ko ye hissa bhejti hai: `X[r][i]` guna `Z[r][j]` par slope guna `G[r][j]`. Weight **untouched** hai agar ye hissa har row mein 0 hai. Agar aise hisse jo 0 nahi hain judkar 0 ban jaayein, to weight untouched nahi hai. Poori layer ke untouched weights gino. Bias nahi ginne hain.
- **Jaagne se kitna door?** Maano kisi sote hue unit ka sirf bias $a \ge 0$ se badhaya jaaye. Unit ka **gap** wo sabse bada $a$ hai jiske saath wo ab bhi sota hai; usse zyada badhane par wo kam se kam ek row par jaag jaata hai.

**`sleep_report(X, W, b, G)` likho.** Teen cheezein return karo: sote hue units ke numbers badhte kram mein (ginti 0 se), untouched weights ki ginti, aur sote hue units ke gaps usi kram mein. Pehli aur aakhri cheez list ya 1-D array ho sakti hai; koi unit na so raha ho to wo khaali hoti hain.

Saare numbers 0.25 ke poore multiples hain, isliye `Z` ke sums aur products exact hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
