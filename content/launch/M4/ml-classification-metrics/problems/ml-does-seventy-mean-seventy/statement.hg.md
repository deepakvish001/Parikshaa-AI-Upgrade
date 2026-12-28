Nashik ke paas angoor ke kisaanon ka ek phone app patti dekh kar batata hai ki mildew hone ka chance kitna hai. Kisaan usi number se spray karta hai ya rukta hai, isliye number imaandaar hona chahiye: jin pattiyon ko lagbhag 70 percent mila, unmein se 100 mein lagbhag 70 ko sach mein mildew hona chahiye.

Jaanch ke liye 0 se 1 tak ki range ko barabar chaudai ke `bins` hisson mein kaato. Hissa $k$ (0 se shuru) mein har wo chance $p$ aata hai jiske liye

$$\frac{k}{bins} \le p < \frac{k+1}{bins}$$

aur aakhri hisse mein $p = 1$ bhi aata hai. Jis hisse mein $n_k \ge 1$ pattiyan hain, uske liye $\bar p_k$ app ke diye chance ka mean hai aur $r_k$ uski un pattiyon ka share hai jinhe mildew tha. Us hisse ka **gap** $|\bar p_k - r_k|$ hai. Khaali hisse chhod diye jaate hain. Kul $n$ pattiyan hon to:

$$\text{expected} = \sum_k \frac{n_k}{n} \, |\bar p_k - r_k| \qquad \text{worst} = \max_k |\bar p_k - r_k|$$

**`promise_gaps(chance, sick, bins)` likho.** `chance` 1-D integer array hai, percent ke sauve hisse mein, yaani `7000` ka matlab $p = 0.7$ aur `10000` ka matlab $p = 1$. `sick` 0 aur 1 ka 1-D array hai. Teen values return karo: expected gap, worst gap, aur un hisson ki ginti jo **zyada waada karte hain**, yaani $\bar p_k > r_k$. Bilkul barabar ho to wo zyada nahi hai. Ek case mein 100,000 pattiyan aur 2,000 hisse ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
