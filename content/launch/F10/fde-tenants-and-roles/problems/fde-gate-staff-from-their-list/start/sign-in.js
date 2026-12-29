// The customer's own sign-in has checked the login. What it tells us about the person comes as JSON in
// `x-identity`; nobody outside can send that header.
//   {"person": "meena", "society": "tulip", "groups": ["TH Gate Staff", "Yoga Club"]}
export function signIn(req, res, next) {
  try {
    req.identity = JSON.parse(req.get("x-identity"));
  } catch {
    return res.status(401).json({ error: "Please sign in" });
  }
  next();
}
