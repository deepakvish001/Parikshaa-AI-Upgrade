Stack ka size fixed hota hai, program shuru hone se pehle tay ho jaata hai. Aam values:

| Kahan | Aam stack size |
|---|---|
| Linux, main thread | 8 MB |
| Windows, main thread | 1 MB |
| Java thread, default | lagbhag 512 KB se 1 MB |

Kuch judges limit badha dete hain, aksar memory limit tak, par har jagah is par bharosa nahi kar sakte. Jab frames fit nahi hote, program crash hota hai: C++ me **Segmentation fault** ya Runtime Error, Java me `StackOverflowError`. Na koi achha message, na koi aadha output jis par bharosa ho.

Andaaza lagao. Maan lo ek simple recursive function har frame me lagbhag 100 bytes leta hai. To 1 MB me lagbhag 10^4 frames aate hain aur 8 MB me lagbhag 8 · 10^4. Isliye:

- **lagbhag 10^4 tak ki depth** (n ≤ 10^4 par recursion, balanced tree, binary search) lagbhag har jagah safe hai;
- **10^5 se 10^6 ki depth** (lambe path par DFS, aisa recursion jo n = 10^6 par 1 kadam se aage badhta hai) khatarnaak hai: lagbhag 10 MB se 100 MB stack.

Hal kiya udaharan 2 counter se depth naapta hai aur ye andaaza print karta hai. Wo sirf 1000 calls gehra jaata hai, to limit ke paas kabhi nahi pahunchta.

Agar depth n tak ja sakti hai aur n bada hai, to recursion ko loop bana do, ya heap par apna explicit stack rakho. Code ko bade stack wale thread me chalana bhi kaam karta hai; stage S5 ye dikhata hai, deep recursion ke saath.
