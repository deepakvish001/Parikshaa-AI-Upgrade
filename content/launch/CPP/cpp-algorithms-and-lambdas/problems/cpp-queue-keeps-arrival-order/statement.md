`n` students wait at the hostel mess. Each has a token name and a group number: group `1` is served first, then group `2`, and so on.

**Write the function `void serveOrder(vector<Token>& queue)`.** It reorders `queue` so that smaller group numbers come first. **Students of the same group keep the order in which they arrived**, whatever their names are.

`struct Token` has `string name` and `int group`. The vector holds the students in order of arrival. The program prints the names in your order.
