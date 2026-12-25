Ek gaon ki library har daan mein mili kitaab ek parchi par likhti hai: uska `title` (ek word) aur `edition` number. Do parchiyan **ek hi kitaab** hain jab title aur edition dono barabar hon. Capital aur small letters alag maane jaate hain.

**Class `Book` likho** jisme constructor `Book(String title, int edition)` ho, aur `equals(Object)` aur `hashCode()` override karo. `Book` kabhi `null` ya kisi aur type ke object ke barabar nahi hoti.

Class ke aas paas ka program likha hua hai. Wo har parchi ke liye naya `Book` banata hai aur use `HashSet<Book>` mein add karta hai. Har parchi ke liye wo `new` print karta hai agar set mein wo kitaab pehle nahi thi, aur `old` agar thi. Ant mein wo alag kitaabon ki ginti print karta hai.
