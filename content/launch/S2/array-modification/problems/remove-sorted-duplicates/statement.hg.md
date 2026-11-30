Jaipur ki Gupta Sweets me ek chhoti machine har customer ke liye ek paper token chhapti hai. Din bhar number sirf badhte hain, isliye tokens ka roll **non-decreasing order** me hota hai. Par machine purani hai. Jab paper atak jaata hai, to wo ek hi number do ya zyada baar lagaatar chhaap deti hai.

Counter par Kiran baithti hai. Raat ko use bills se milaane ke liye ek saaf list chahiye, jisme **har token number ki ek copy** ho, usi kram me.

**Har token number ki ek copy rakho, kram me, aur print karo ki kitne numbers bache aur saaf list kya hai.**

Function `removeDuplicates(a)` likho. Ise array `a` milta hai aur ye use **in place** badalta hai. Ek write index rakho. Array par chalo, aur value ko write index wale box me tabhi copy karo jab wo **aakhri rakhi gayi value** se alag ho. Aakhir me write index lautao: kitni values rakhi gayi. Aas-paas ka program ye number line 1 par print karta hai, aur `a` ke utne pehle boxes line 2 par, single spaces ke saath.

Roll par kam se kam 1 token hota hai, isliye kam se kam 1 number hamesha bachta hai. Agar koi number repeat nahi hota, to kuch nahi badalta.
