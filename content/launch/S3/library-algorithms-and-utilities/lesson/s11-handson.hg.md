**Task: ginti aur pehli jagah.** n sorted integers aur q queries x padho. Har x ke liye print karo ki kitne elements x ke barabar hain aur pehle element ≥ x ka index, ya koi na ho to n. [2 4 4 4 7 9] aur queries 4, 5, 1, 9 aur 10 ke jawab "3 1", "0 4", "0 0", "1 5" aur "0 6" hain.

Har query par scan O(n · q) hai, n = q = 2 · 10^5 ke liye 4 · 10^10 kadam tak. 2 binary searches har query par O(log n) ki hain.

C++ me `lower_bound` aur `upper_bound` bulao aur ghatao. Java me `Arrays.binarySearch` chhodo, jo x ka koi bhi index aur x na ho to negative code deta hai; `<` ya `<=` chunne wale flag ke saath 1 bound function likho. Dono starters tezi se padhte aur print karte hain; sirf 2 searches baaki hain.
