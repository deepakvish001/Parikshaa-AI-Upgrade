**Write the function `addCommas(line)`** that returns the line with commas added, the **Indian way**, to every amount written as `Rs ` (with one space) followed by digits. The last three digits form one group, and before them every group has two digits. So `Rs 12345678` becomes `Rs 1,23,45,678`.

- Only the digits that come right after `Rs ` are an amount. Train numbers, ticket numbers and all other digits stay as they are.
- The amount ends at the first character that is not a digit. So digits after a decimal point do not change.
- An amount may be longer than what a `Number` can hold exactly. Its digits, leading zeros too, must stay the same.
