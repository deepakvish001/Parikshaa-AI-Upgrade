A village post office types the amount of every money slip as one line of text. A plus amount is money sent, a minus amount is money returned. Some lines are badly typed.

**Write `std::string readSlip(const std::string& slip, long long& total)`.** Read the line with `std::stoi`, which skips spaces at the start, reads an optional sign and then digits, and stops at the first other character. Return:

- `no number`, if `stoi` throws `std::invalid_argument`;
- `too big`, if `stoi` throws `std::out_of_range` (the number does not fit in an `int`);
- `extra K`, if a number was read but `K` characters are left after it (spaces count too);
- `ok V` otherwise, where `V` is the number. Only then add `V` to `total`.

The program reads the lines, calls your function for each, and prints the total at the end.
