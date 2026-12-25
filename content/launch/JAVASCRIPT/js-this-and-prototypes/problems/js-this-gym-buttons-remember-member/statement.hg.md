Ek gym mein `n` members hain. Har member object mein `name`, uthaye gaye kilo ka `total`, `sets` ki ginti aur method `lift(kg)` hai, jo ek set jodta hai aur line `name total sets` return karta hai.

Member kisi weight ke liye one-touch button bana sakta hai. Gym ki screen buttons rakhti hai aur unhe baad mein dabati hai.

**Function `makeButton(kg)` likho.** Program ise har member par lagata hai aur `member.makeButton(kg)` ki tarah call karta hai. Ye bina arguments wala function return karta hai. Us function ko har baar dabane par **usi member** ke liye `lift(kg)` chalna chahiye aur uski line return honi chahiye.

Screen button do tareekon se dabati hai: akela `press()`, ya screen object ki property ki tarah `screen.press()`. Dono chalne chahiye. Ek button kai baar dab sakta hai, aur do press ke beech member ka name badal sakta hai.
