Matrix ke sawaal interviews ke favourite hain: "matrix ko spiral order me print karo", "image ko 90 degrees in place rotate karo", "aisi matrix me khojo jiski rows aur columns sorted hon", "O(1) extra space me matrix zeros set karo" aur "diagonals ko zig-zag order me print karo".

Achha jawab ek raasta pakadta hai:

1. Shape ke baare me poochho. Kya ye square hai? Kya n ya m 1 ho sakta hai?
2. Pehle aasan tareeka bolo: visited array, ek copy, ya extra arrays.
3. Phir pattern do: 4 boundaries, transpose + reverse, top-right kona, ya row 0 aur column 0 me flags.
4. Batao ye sahi kyun hai: stop checks, `(i, j) -> (j, n - 1 - i)`, har compare jo row ya column chhodta hai, phases ka kram.
5. Ek chhota case bol kar chalao, ek akeli row samet.

Contests me (ratings lagbhag 1000 se 1400), ye bade problems ke andar aate hain: compare karne se pehle pattern ghumaao, rings par chalo, ya cells ko `i + j` se group karo.

> **Note:** Sorted khoj ke baad interviewers aksar poochhte hain "top-left kona kyun nahi?" Do bade padosiyon se jawab do.
