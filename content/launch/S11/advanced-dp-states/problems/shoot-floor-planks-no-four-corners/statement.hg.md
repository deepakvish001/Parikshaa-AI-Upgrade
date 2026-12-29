Ek floor me `h` rows aur `w` columns ke unit cells hain. `#` wala cell khaali rehta hai. `.` wale cell ko dhakna zaroori hai. Tiles sirf `1 × 2` ke planks hain, row ke saath ya column ke saath. Planks sirf `.` cells par lagte hain, overlap nahi karte, aur milkar har `.` cell dhakte hain.

**Grid ka koi corner point chaar alag planks se touch nahi hona chahiye**.

**Planks bichhane ke tareeke gino**, modulo `1000000007`. Do tareeke alag hain agar koi do cells ek me ek hi plank par hon aur doosre me nahi.

Function `countFloors(h, w, floor)` likho (Python aur C me: `count_floors`) jo ye ginti lautaye.
