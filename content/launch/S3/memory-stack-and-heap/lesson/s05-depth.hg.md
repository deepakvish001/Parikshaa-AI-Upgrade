Stack ka size program shuru hone se pehle fixed ho jaata hai:

| Kahan | Aam stack size |
|---|---|
| Linux, main thread | 8 MB |
| Windows, main thread | 1 MB |
| Java thread, default | lagbhag 512 KB se 1 MB |

Kuch judges ise badha dete hain, par is par bharosa nahi kar sakte. Jab frames fit nahi hote, program crash hota hai: C++ me **Segmentation fault** (Runtime Error), Java me `StackOverflowError`.

Andaaza lagao. Maan lo simple recursive function har frame me lagbhag 100 bytes leta hai. To 1 MB (1048576 bytes) me lagbhag 10^4 frames aate hain aur 8 MB me lagbhag 8 · 10^4. Isliye lagbhag 10^4 tak ki depth (balanced tree, binary search, n ≤ 10^4 par recursion) lagbhag har jagah safe hai, jabki 10^5 se 10^6 ki depth (lambe path par DFS, n = 10^6 par kadam-kadam chalta recursion) ko lagbhag 9.5 MB se 95 MB chahiye: khatarnaak.

Hal kiya udaharan 2 counter se depth naapta hai, sirf 1000 calls gehra, aur ye andaaza print karta hai.

Agar depth bade n tak ja sakti hai, to loop likho, ya heap par apna stack rakho. Code ko bade stack wale thread me chalana bhi kaam karta hai; stage S5 ye dikhata hai.
