Sorting room mein bags doosre bags ke andar khulte hain. Room ka apna bag `office` hai. Bag ek local object hai, isliye jab uska block khatam hota hai to wo band ho jaata hai.

**Class `Bag` likho**, `Bag(const string& name, Bag* parent)` (`office` ke liye `parent` `nullptr` hai), ek letter ke liye `void put(long long grams)`, aur destructor ke saath.

- Constructor `+ name d` print karta hai, jahan `d` depth hai: `office` ke liye `0`, warna parent se ek zyada.
- Destructor `- name letters grams open` print karta hai: is bag ke letters aur total weight, **andar rahe saare bags samet**, aur iske band hone ke baad khule bags ki ginti. Phir iske letters aur weight parent mein chale jaate hain.

Program in commands se bags banata hai: `open name` aur `safe name` current bag ke andar bag kholte hain, `put w` current bag mein letter daalta hai, `close` current block khatam karta hai, aur `alarm` exception phenkta hai. Exception sabse paas wale `safe` bag **samet** tak har bag band karti hai; us safe bag ke baaki commands chhod diye jaate hain. Aas paas koi safe bag na ho to din khatam, sab bags band. Commands khatam hone par khule bags bhi band ho jaate hain.
