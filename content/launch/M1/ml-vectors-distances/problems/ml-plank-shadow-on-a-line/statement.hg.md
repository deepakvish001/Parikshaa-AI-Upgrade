Ek carpenter plank par seedhi chalk line kheenchta hai. Line point `start` se guzarti hai aur arrow `way` ke saath **dono** taraf bina ant ke chalti hai. Yahan wahan keelen nikli hui hain. Har keel ke liye use line par wo jagah chahiye jo uske sabse paas hai, jise **foot** kehte hain, aur keel se us foot tak ki doori.

Line ki har jagah `start` mein kuch $t$ arrows jodne se milti hai:

$$f(t) = \text{start} + t \cdot \text{way}$$

Pehle kaagaz par nikaalo ki kaunsa $t$ doori ko sabse chhota banata hai. Ek chhota formula hai, khoj ki zaroorat nahi.

**`nails_to_line(nails, start, way)` likho.** `nails` ka shape `(n, d)` hai, har row mein ek keel; `start` aur `way` `d` lambai ke 1-D arrays hain. Arrow ki lambai **kuch bhi** ho sakti hai, sirf 1 nahi. Feet return karo, shape `(n, d)`, aur doori, shape `(n,)`. Agar `way` mein sirf zero hain, to line ek hi point `start` hai, aur wahi har keel ka foot hai. Har doori seedhe keel se uske foot tak naapo: do lagbhag barabar lambaiyon ke squares ghatane se yahan bahut zyada digits kho jaate hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Agar tumne koi input badla, to wo `the inputs were changed` line bhi print karta hai, aur jawab galat hai.
