`square_corners(A)` ko theek karo taaki `A` ke columns lagbhag ek disha me hon tab bhi nateeje ke columns orthogonal rahein.

Program $Q$ ko column dar column, left se right banata hai:

- $A$ ke column $a_j$ me se $Q$ ke saare pehle columns par uski shadows nikaalo; jo bacha wo $r$;
- $q_j = r / \|r\|$.

Kaagaz par $Q$ ke saare columns right angle par hain. Par jab $A$ ke columns lagbhag parallel hon to program aise columns deta hai jo 90 ki jagah **60 degrees** par milte hain, bina kisi error ke, jabki formula sahi hai.

**Wajah dhundo aur `square_corners(A)` theek karo.** `A` shape `(m, n)` ka float array hai, `m ≥ n`. Usi shape ka $Q$ return karo. `A` ko mat badalna.

Checker $Q$ ko tab maanta hai jab:

- har column ki lambai 1 ho aur koi bhi do columns ka dot product 0, dono $10^{-12}$ tak;
- column $a_j$ $Q$ ke pehle $j$ columns se ban sake (1 se gino); jo kami rahe wo $10^{-11} \cdot \|a_j\|$ tak;
- $q_j \cdot a_j > 0$, yaani koi column ulta nahi.

Har test me shadows hatne ke baad column ki lambai ka kam se kam $10^{-8}$ bachta hai, to koi column drop nahi hota. Teeno niyam poore hon to `np.linalg.qr` jaise ready functions allowed hain.
