Class `Book` likho, constructor `Book(String title, int edition)`, aur `equals(Object)` aur `hashCode()` override karo.

Do books **same** hain jab `title` (ek word) aur `edition` number dono barabar hon. Capital aur small letters alag hain. `Book` kabhi `null` ya doosre type ke object ke barabar nahi.

Program har donate hui book ki parchi ke liye naya `Book` banata hai aur `HashSet<Book>` mein daalta hai. Set mein pehle se na ho to `new`, ho to `old` print karta hai, aur ant mein alag books ki ginti.
