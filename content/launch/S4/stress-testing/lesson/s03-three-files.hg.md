Stress test 3 programs hain jo 1 input format par sahmat hain.

| file | ye kya karti hai | niyam |
|---|---|---|
| `brute.cpp` / `Brute.java` | problem sabse seedhe tareeke se hal karti hai: har stretch, har pair, har subset, har order aazmaao | ye saaf-saaf sahi honi chahiye; speed se farak nahi padta |
| `fast.cpp` / `Main.java` | tumhara asli solution | bina badlaav: wahi file jo tum submit karoge |
| `gen.cpp` / `Gen.java` | jo seed mila usse bana 1 valid input print karti hai | chhote sizes, aur statement ka har niyam maane |

**Brute.** Ise naya likho, statement se, kabhi tez code ke hisse copy karke nahi. Copy kiya loop apna bug saath le aata hai, aur tab dono programs galat jawab par sahmat ho jaate hain. O(n^3) loop ya O(2^n) search theek hai, kyunki n zyaada se zyaada lagbhag 8 hoga. Agar problem minimum maangti hai, to sab kuch aazmaao aur minimum lo. Brute tumhara judge hai, to use boring rakho.

**Tez solution.** Ye input waise hi padhta hai aur output waise hi print karta hai jaise judge par. Stress ke dauran isme debug prints mat jodo: jab jawab sahmat hon, outputs ka text bhi same hona chahiye.

**Generator.** Ise ek seed milta hai, usse 1 random input banata hai aur print karta hai. 3 faisle maayne rakhte hain:

- **Chhote sizes.** n 1 se 6 ya 8 tak. Chhota test brute ke liye jaldi hai aur fail hone par padhne me aasaan.
- **Chhoti values.** -9 se 9 tak, ya 0 se 3 tak. Chhoti ranges repeats, ties, zeros aur negatives ko aam bana deti hain, aur bugs wahin rehte hain.
- **Sirf valid input.** Agar statement kehta hai ki array sorted hai, values distinct hain, ya k ≤ n, to generator ko ye pakka karna hoga. Niyam todne wale input par mismatch ek jhootha alarm hai, aur tum us par time gawaaoge. Hal kiya udaharan 3 aisa ek dikhata hai.

Stress test sabse chhoti ranges se shuru karo. Unhe tabhi badhao jab 10^4 tests kuch na dhoondh paayein. Jo bug n = 50 par hi dikhe wo kam hota hai; zyaadatar bugs n ≤ 5 par dikh jaate hain.
