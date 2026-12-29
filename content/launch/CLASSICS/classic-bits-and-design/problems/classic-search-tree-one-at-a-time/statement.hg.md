**Binary search tree ke upar ek cursor banao jo `has` (kya koi number abhi baaki hai?) aur `next` (sabse chhota bacha hua number padho) de sake.** Tree ke alawa cursor sirf `O(height)` numbers rakh sakta hai, isliye poora tree list me copy mat karo.

Tree me kisi node ke left subtree ka har number us node se chhota hai, aur right subtree ka har number bada.

Class `BookCursor` likho jisme `next()` aur `hasNext()` methods hon (Python me: `has_next`; C me: functions `cursor_next` aur `cursor_has_next`). Kuch na bacha ho to `next()` `-1` lautata hai.
