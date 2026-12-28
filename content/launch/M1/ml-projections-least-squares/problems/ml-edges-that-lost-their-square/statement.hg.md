Ek map office gaon ko arrows se naapta hai, table $A$ ke har **column** mein ek arrow. Editor wala program unse saaf arrows ki table $Q$ banata hai, column by column, baayein se daayein:

- $A$ ke column $a_j$ se $Q$ ke saare pehle wale columns par uski parchhaiyan hatao; jo bacha wo $r$ hai
- $Q$ ka column $q_j$ hai $r / \|r\|$, yaani uski lambai 1 hai aur disha $r$ wali

Kaagaz par tab $Q$ ke saare columns right angle par hote hain. Zyadatar gaon mein yahi nikalta hai. Par ek seedhi nehar ke kinare saare arrows lagbhag ek hi taraf jaate hain, aur wahan office ko aise saaf arrows mile jo 90 ki jagah **60 degrees** par milte hain. Program ki koi line error nahi deti, aur kaagaz wala formula sahi hai.

**Wajah dhoondho aur `square_corners(A)` ko theek karo.** `A` shape `(m, n)` ka float array hai, `m ≥ n`. Usi shape ka $Q$ return karo. `A` ko mat badalna.

Ek checker tumhara $Q$ padhta hai aur teen baatein sach hone par use maanta hai:

- har column ki lambai 1 hai aur kinhi do columns ka dot product 0 hai, dono $10^{-12}$ tak
- column $a_j$ ko $Q$ ke pehle $j$ columns se banaya ja sakta hai (1 se ginte hue); jo kami rahe wo zyada se zyada $10^{-11} \cdot \|a_j\|$ hai
- $q_j \cdot a_j > 0$, yaani koi arrow ulta nahi hua

Har test mein parchhaiyan hatne ke baad har column ki kam se kam $10^{-8}$ hisse ki lambai bachti hai, isliye koi column chhodna nahi padta.

Tum program ko theek kar sakte ho ya function naya likh sakte ho. `np.linalg.qr` jaisa taiyaar function bhi chalega, agar return ki hui table teeno rules maane.
