Bachche park ke `S` spots ke beech treasure hunt khelte hain, spots 0 se numbered hain. Har spot ka ek score $V$ hai: yahan se aage kitne points aur aayenge. Saare scores 0 se shuru hote hain. Ret par har kadam ek **footprint** chhodta hai, aur footprints halke padte jaate hain. Jab koi move umeed se achha ya bura nikle, to footprint wala har spot usse seekhta hai, taaze nishaan halke nishaanon se zyada.

Ek move `(s, r, z)` hai: spot $s$ se bachche ko $r$ points mile aur ab wo spot $z$ par hai. $z$ `-1` ho to hunt isi move se khatam hua, aur agla move saaf ret par naya hunt shuru karta hai. Hunt ke andar agla move hamesha $z$ se shuru hota hai.

$e[x]$ spot $x$ ke nishaanon ki taakat hai, shuru mein 0. Har move ke liye, isi kram mein:

1. Surprise $d = r + \gamma \, V[z] - V[s]$ hai, scores jaise abhi hain unhi se. Hunt khatam hua ho to $V[z]$ 0 gina jaata hai.
2. Naya nishaan judta hai: $e[s] \leftarrow e[s] + 1$. Jis spot par dobara aaye wahan ek se zyada nishaan hain.
3. **Har** spot $x$ seekhta hai: $V[x] \leftarrow V[x] + \alpha \, d \, e[x]$.
4. Saare nishaan halke hote hain: $e[x] \leftarrow \gamma \, \lambda \, e[x]$. Hunt khatam hua ho to saare nishaan mita diye jaate hain: $e[x] = 0$.

$\lambda = 0$ ho to sirf wahi spot seekhta hai jise abhi chhoda. $\lambda = 1$ ho to khabar poore hunt mein peeche tak jaati hai. Beech mein update 1, 2, 3, ... moves aage dekhne ka mix hai, jahan ek move aur aage dekhna $\lambda$ guna gina jaata hai.

**`hunt_scores(S, moves, points, alpha, gamma, lam)` likho.** `moves` `(n, 2)` shape ka integer array hai jiske columns $s$ aur $z$ hain; `points` length `n` ka float array hai. Aakhri move ke baad ke `S` scores return karo.

100000 spots ke park mein ek hunt mein 100000 moves ho sakte hain. Har move mein har spot ke liye step 3 karna bahut dheema hai, NumPy se bhi.
