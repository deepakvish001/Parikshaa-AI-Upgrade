A depot has `n` bays. The bus waiting at bay `i` (counted from `1`) has the route number `routes[i-1]`. The announcement button of each bay has its own function, and the buttons are pressed later, in any order.

**Write the function `makeCallers(routes)`.** It returns an array of `n` functions. Calling the function for bay `i`, with no arguments, returns the string `Bay i: route R`, where `R` is the route of that bay.

The program around it makes all the functions first. Only then does it call the ones that were pressed. A button may be pressed many times or never.
