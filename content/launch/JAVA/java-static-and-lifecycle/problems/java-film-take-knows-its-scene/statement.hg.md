Film set par har **scene** baar baar shoot hota hai. Har koshish ek **take** hai. Director kisi bhi waqt scene ka title badal sakta hai, aur tab us scene ke har purane take par naya title dikhna chahiye.

**Class `Scene` likho jiske andar ek non-static inner class `Take` ho.**

- `Scene(String title)` bina kisi take wala scene banata hai.
- `void rename(String title)` title badalta hai.
- `scene.new Take()` us `scene` ka agla take shoot karta hai. Ek scene ke takes `1, 2, 3, ...` number hote hain.
- Take ka `String slate()` return karta hai `title-number/total`: scene ka **abhi** ka title, is take ka number, aur scene mein **abhi** kitne takes hain.
- Take ka `boolean sameScene(Take other)` batata hai ki dono takes ek hi scene object ke liye shoot hue the ya nahi. Do scenes ka title same ho sakta hai, phir bhi wo alag hain.

Input padhne aur print karne wala program likha hua hai.
