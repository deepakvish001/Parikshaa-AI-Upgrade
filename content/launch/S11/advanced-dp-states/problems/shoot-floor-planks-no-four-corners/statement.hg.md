Ek film crew `h` rows aur `w` columns ke unit cells wale shooting floor ko dhakta hai. `#` wale cell me camera mount hai aur wo khaali rehta hai. `.` wale cell ko dhakna zaroori hai. Tiles sirf `1 × 2` ke planks hain, jo row ke saath ya column ke saath lag sakte hain. Planks sirf `.` cells par lagte hain, overlap nahi karte, aur milkar har `.` cell dhakte hain.

Camera trolley us jagah atakti hai jahan chaar planks milte hain. Isliye **grid ka koi corner point chaar alag planks se touch nahi hona chahiye**.

**Planks bichhane ke tareeke gino**, modulo `1000000007`. Do tareeke alag hain agar koi do cells ek me ek hi plank par hon aur doosre me nahi.

Function `countFloors(h, w, floor)` likho (Python aur C me: `count_floors`) jo ye ginti lautaye.
